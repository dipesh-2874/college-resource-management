import prisma from "../config/prisma.js";
import AppError from "../utils/AppError.js";
import { parseCollegeEmail } from "../utils/collegeEmailParser.js";
import { verifyGoogleIdToken } from "./googleAuth.service.js";

export const authenticateWithGoogle = async (idToken) => {
  // Step 1: Verify Google identity
  const googleUser = await verifyGoogleIdToken(idToken);

  // Step 2: Validate college email format
  const studentInfo = parseCollegeEmail(googleUser.email);

  if (!studentInfo) {
    throw new AppError(
      "Only valid JGEC college email addresses are allowed.",
      403
    );
  }

  // Step 3: Find the college
  const college = await prisma.college.findUnique({
    where: {
      code: studentInfo.collegeCode,
    },
  });

  if (!college) {
    throw new AppError(
      "Your college is not currently supported.",
      403
    );
  }

  // Step 4: Check whether this Google account already exists
  const existingUser = await prisma.user.findUnique({
    where: {
      email: googleUser.email,
    },
  });

  if (existingUser) {
    if (
      existingUser.googleId &&
      existingUser.googleId !== googleUser.googleId
    ) {
      throw new AppError(
        "This email is linked to a different Google account.",
        409
      );
    }

    if (!existingUser.googleId) {
      throw new AppError(
        "This account needs administrator-assisted Google account linking.",
        409
      );
    }

    if (!existingUser.isActive) {
      throw new AppError("Your account is inactive.", 403);
    }

    if (!existingUser.registrationCompletedAt) {
      return {
        status: "REGISTRATION_REQUIRED",
        email: googleUser.email,
        studentInfo,
      };
    }

    return {
      status: "LOGIN_REQUIRED",
      user: {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
        verificationStatus: existingUser.verificationStatus,
      },
    };
  }

  // Step 5: Check if the student number is already registered
  const existingStudent = await prisma.user.findFirst({
    where: {
      collegeId: college.id,
      studentNumber: studentInfo.rollNumber,
    },
  });

  if (existingStudent) {
    throw new AppError(
      "This student number is already registered.",
      409
    );
  }

  // Step 6: New student must complete registration
  return {
    status: "REGISTRATION_REQUIRED",
    email: googleUser.email,
    studentInfo,
  };
};
