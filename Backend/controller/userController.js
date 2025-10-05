import { ApiError } from "../helper/ApiError.js";
import { ApiResponse } from "../helper/ApiResponse.js";
import { asyncHandler } from "../helper/AsyncHandler.js";
import generateToken from "../helper/token.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

const registerController = asyncHandler(async (req, res) => {
  const { name, email, password, subject, CollegeName } = req.body;

  if (!name || !email || !password || !subject || !CollegeName) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, "User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    subject,
    CollegeName,
  });
0
  return res
    .status(200)
    .json(new ApiResponse(200, "User successfully registered", user));
});



const loginController = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({ email });
  if (!existingUser) {
    throw new ApiError(404, "User not found");
  }

  const isPasswordMatch = await bcrypt.compare(password, existingUser.password);
  if (!isPasswordMatch) {
    throw new ApiError(400, "Invalid credentials");
  }

  // Generate token & set cookie
  const token=generateToken(res, existingUser._id);

  return res
    .status(200)
  .json(new ApiResponse(200, "Login successful", { user: existingUser, token }));
});


const logoutController = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0), // expire immediately
  });

  return res
    .status(200)
    .json(new ApiResponse(200, "Logged out successfully", null));
});




export  {loginController,registerController,logoutController};