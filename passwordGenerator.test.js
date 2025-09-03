const generatePassword = require("./passwordGenerator");

describe("Password Generator", () => {
  test("Password length validation", () => {
    const password = generatePassword(10, "low");
    expect(password.length).toBe(10);
  });

  test("Low strength should only have lowercase letters", () => {
    const password = generatePassword(20, "low");
    expect(/^[a-z]+$/.test(password)).toBe(true);
  });

  test("Medium strength should include uppercase letters", () => {
    const password = generatePassword(20, "medium");
    expect(/[A-Z]/.test(password)).toBe(true);
  });

  test("High strength should include numbers and special characters", () => {
    const password = generatePassword(30, "high");
    expect(/[0-9]/.test(password)).toBe(true); // has numbers
    expect(/[!@#$%^&*()_+\[\]{}|;:,.<>?]/.test(password)).toBe(true); // has special chars
  });

  test("Invalid strength throws error", () => {
    expect(() => generatePassword(10, "invalid")).toThrow("Invalid strength level");
  });
});