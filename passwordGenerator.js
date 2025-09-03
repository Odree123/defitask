function generatePassword(length, strength) {
  const lowChars = "abcdefghijklmnopqrstuvwxyz";
  const mediumChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const highChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+[]{}|;:,.<>?";

  let characters = "";

  switch (strength) {
    case "low":
      characters = lowChars;
      break;
    case "medium":
      characters = mediumChars;
      break;
    case "high":
      characters = highChars;
      break;
    default:
      throw new Error("Invalid strength level. Use 'low', 'medium', or 'high'.");
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return password;
}

module.exports = generatePassword;