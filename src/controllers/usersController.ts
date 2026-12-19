import { Request, Response } from "express";
import { validateUserUpdate } from "../validation/validateUser";
import userSchema from "../models/userSchema";
import { AuthRequest } from "../types/requestTypes";
import { validateRegisterUser } from "../validation/validateUser";
import bcrypt from "bcryptjs";

/**
 * @desc Get all users (Admin Only)
 * @route GET /users
 * @access Private (Admin)
 */
const users_get = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await userSchema.find().select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ success: false, message: "Error fetching users" });
  }
};

/**
 * @desc Create a user (Admin Only)
 * @route POST /user
 * @access Private (Admin)
 */
const user_admin_post = async (req: Request, res: Response): Promise<void> => {
  const { error, value } = validateRegisterUser.validate(req.body);
  if (error) {
    res.status(400).json({ success: false, message: error.details[0].message });
    return;
  }

  try {
    const existingUser = await userSchema.findOne({
      $or: [{ email: value.email }, { username: value.username }],
    });
    if (existingUser) {
      res.status(409).json({ success: false, message: "Email or username is already registered" });
      return;
    }

    const hashedPassword = await bcrypt.hash(value.password, 10);
    const user = await new userSchema({
      ...value,
      password: hashedPassword,
      isAdmin: value.isAdmin ?? false,
    }).save();
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _password, ...userResponse } = user.toObject();

    res.status(201).json({ success: true, data: userResponse });
  } catch (error) {
    console.error("Admin user creation error:", error);
    res.status(500).json({ success: false, message: "Error creating user" });
  }
};

/**
 * @desc Get a single user by ID
 * @route GET /users/:id
 * @access Private (Any Authenticated User)
 */
const user_get = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await userSchema.findById(req.params.id).select("-password");

    if (user) {
      res.status(200).json({ success: true, data: user });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ success: false, message: "Error fetching user" });
  }
};

/**
 * @desc Update user's own profile
 * @route PUT /users/:id
 * @access Private (User Only)
 */
const user_put = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Validate input data
    const { error } = validateUserUpdate.validate(req.body, { allowUnknown: true, stripUnknown: true });
    if (error) {
      res.status(400).json({ success: false, message: error.details[0].message });
      return;
    }

    // Prevent password update
    if (req.body.password) {
      res.status(400).json({ success: false, message: "Password cannot be updated using this endpoint" });
      return;
    }

    // Update user
    const updatedUser = await userSchema.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    ).select("-password");

    if (updatedUser) {
      res.status(200).json({ success: true, message: "Profile updated successfully", data: updatedUser });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ success: false, message: "Error updating profile" });
  }
};

/**
 * @desc Update a user's admin status (Admin Only)
 * @route PATCH /users/:id/admin
 * @access Private (Admin)
 */
const user_admin_status_put = async (req: Request, res: Response): Promise<void> => {
  if (
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body) ||
    typeof req.body.isAdmin !== "boolean" ||
    Object.keys(req.body).length !== 1
  ) {
    res.status(400).json({ success: false, message: "Request body must contain only a boolean isAdmin value" });
    return;
  }

  try {
    const updatedUser = await userSchema.findByIdAndUpdate(
      req.params.id,
      { $set: { isAdmin: req.body.isAdmin } },
      { new: true, runValidators: true }
    ).select("-password");

    if (updatedUser) {
      res.status(200).json({ success: true, data: updatedUser });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    console.error("Error updating user admin status:", error);
    res.status(500).json({ success: false, message: "Error updating user admin status" });
  }
};

/**
 * @desc Delete a user by ID (Admin Only)
 * @route DELETE /users/:id
 * @access Private (Admin)
 */
const user_delete = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const deletedUser = await userSchema.findByIdAndDelete(req.params.id);
    if (deletedUser) {
      res.status(200).json({ success: true, message: "User deleted successfully" });
    } else {
      res.status(404).json({ success: false, message: "User not found" });
    }
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ success: false, message: "Error deleting user" });
  }
};

export { users_get, user_admin_post, user_get, user_put, user_admin_status_put, user_delete };
