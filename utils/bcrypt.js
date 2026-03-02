// Password hashing implemented using bcryptjs library.
// Reference (Harvard style):
// bcryptjs (n.d.) bcryptjs – Optimized bcrypt in JavaScript. 
// Available at: https://www.npmjs.com/package/bcryptjs

import bcrypt from "bcryptjs";

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

export const comparePassword = async (password, hashedPassword) => {
  const isMatch = await bcrypt.compare(password, hashedPassword);
  return isMatch;
};
