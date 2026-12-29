const DEPARTMENTS = {
  cse: "CSE",
  ece: "ECE",
  it: "IT",
  ee: "EE",
  me: "ME",
  ce: "CE",
};

const COLLEGES = {
  jgec: {
    code: "JGEC",
    domain: "jgec.ac.in",
  },
};

export const parseCollegeEmail = (email) => {
  if (typeof email !== "string") {
    return null;
  }

  const normalizedEmail = email.trim().toLowerCase();

  const emailRegex =
    /^([a-z]{2})(\d{2})(\d+)@([a-z]+)\.(jgec\.ac\.in)$/;

  const match = normalizedEmail.match(emailRegex);

  if (!match) {
    return null;
  }

  const [
    ,
    initials,
    graduationYear,
    rollNumber,
    departmentCode,
    collegeDomain,
  ] = match;

  const college = COLLEGES.jgec;

  if (collegeDomain !== "jgec.ac.in") {
    return null;
  }

  const department = DEPARTMENTS[departmentCode];

  if (!department) {
    return null;
  }

  return {
    email: normalizedEmail,
    initials,
    graduationYear: 2000 + Number(graduationYear),
    rollNumber,
    department,
    collegeCode: college.code,
  };
};
