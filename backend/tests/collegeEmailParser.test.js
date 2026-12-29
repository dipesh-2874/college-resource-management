import { describe, it, expect } from "vitest";
import { parseCollegeEmail } from "../src/utils/collegeEmailParser.js";

describe("JGEC college email parser", () => {
  it("extracts student details from a valid email", () => {
    const result = parseCollegeEmail(
      "dd2874@cse.jgec.ac.in"
    );

    expect(result).toEqual({
      email: "dd2874@cse.jgec.ac.in",
      initials: "dd",
      graduationYear: 2028,
      rollNumber: "74",
      department: "CSE",
      collegeCode: "JGEC",
    });
  });

  it("accepts uppercase email input", () => {
    const result = parseCollegeEmail(
      "DD2874@CSE.JGEC.AC.IN"
    );

    expect(result?.department).toBe("CSE");
  });

  it("rejects unsupported departments", () => {
    expect(
      parseCollegeEmail("dd2874@abc.jgec.ac.in")
    ).toBeNull();
  });

  it("rejects other college domains", () => {
    expect(
      parseCollegeEmail("dd2874@cse.other.ac.in")
    ).toBeNull();
  });

  it("rejects malformed emails", () => {
    expect(
      parseCollegeEmail("invalid-email")
    ).toBeNull();
  });
});
