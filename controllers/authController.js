import User from "../models/UserModel.js";
import { v4 as uuidv4 } from "uuid";
import { createJWT } from "../utils/jwtUtils.js";
import { comparePassword, hashPassword } from "../utils/bcrypt.js";
import { getRandomName } from "../utils/funnyNames.js";
import { BadRequestError } from "../error/customErrors.js";


// Authentication module implementation (Register, Login, Logout)
//
// References (Harvard style):
//
// uuid (n.d.) uuid – RFC4122 UUIDs for JavaScript. 
// Available at: https://www.npmjs.com/package/uuid 
// (Accessed: 1 March 2026).
//
// auth0 (n.d.) JSON Web Token Introduction. 
// Available at: https://jwt.io/introduction 
// (Accessed: 1 March 2026).
//
// Express.js (n.d.) Express API Reference – res.cookie(). 
// Available at: https://expressjs.com/en/5x/api.html#res.cookie 
// (Accessed: 1 March 2026).


export const registerUser = async (req, res) => {
  const { password } = req.body;
  if (!password) throw new BadRequestError("Password is required");

  const hashedPassword = await hashPassword(password);

  // create uuid
  const userId = uuidv4();

  const newUser = new User({
    userId,
    password: hashedPassword,
    name: getRandomName(),
  });

  await newUser.save();

  // create jwt
  const token = createJWT({
    userId: newUser.userId,
    _id: newUser._id,
    role: newUser.role || "user",
  });
const halfHour = 1000 * 60 * 30;

//token as a cookie
res.cookie("token", token, {
  httpOnly: true,
  expires: new Date(Date.now() + halfHour),
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
});
  res.status(201).json({
    message: "User created successfully",
    userId: newUser.userId,
    name: newUser.name,
    token,
  });
};

//login
export const loginUser = async (req, res) => {
  const { userId, password } = req.body;
  if (!userId || !password)
    throw new BadRequestError("userId and password required");

  const user = await User.findOne({ userId });
  if (!user) throw new NotFoundError("User not found");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new BadRequestError("Invalid credentials");

  const token = createJWT({
    userId: user.userId,
    _id: user._id,
    role: user.role,
  });
const halfHour = 1000 * 60 * 30;

res.cookie("token", token, {
  httpOnly: true,
  expires: new Date(Date.now() + halfHour),
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
});

  res.status(200).json({
    message: "Login successful",
    user: {
      userId: user.userId,
      name: user.name,
      role: user.role,
    },
  });
};
//Set token cookie to “logout” with immediate expiry
export const logout = async (req, res) => {
  res.cookie("token", "logout", {
    httpOnly: true,
    expires: new Date(Date.now()),
  });

  res.status(200).json({ message: "Logged out successfully" });
};

export const getAllUser = async (req, res) => {
  const users = await User.find({ role: "user" }).select("-password");
  if (!users) throw new NotFoundError("user not found");
  res.status(200).json(users);
};

export const removeUser = async (req, res) => {
  const { id } = req.params;

  const user = await User.findByIdAndDelete(id);

  if (!user) throw new NotFoundError("User not found");

  res.status(200).json({
    message: "User removed successfully",
  });
};
