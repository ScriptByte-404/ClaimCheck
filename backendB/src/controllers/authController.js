import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import { createUser, findByEmail, findById, updateProfilePicture } from "../models/userModel.js";

const IMAGE_DATA_URL = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/;
const MAX_PROFILE_IMAGE_LENGTH = 2_800_000;

export async function register(req, res) {
  try {
    const error = validateRegister(req.body);
    if (error) {
      throw new AppError(error, 400);
    }
    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const existing = await findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    // Public registration must never grant privileged roles.
    const requestedRole = req.body.role || 'consumer';
    if (!['consumer', 'farmer'].includes(requestedRole)) {
      throw new AppError('Role must be consumer or farmer', 400);
    }
    const role = requestedRole;
    const profilePicture = req.body.profilePicture;
    if (role !== 'admin' && (typeof profilePicture !== 'string' || !IMAGE_DATA_URL.test(profilePicture) || profilePicture.length > MAX_PROFILE_IMAGE_LENGTH)) {
      throw new AppError('Add a PNG, JPG, or WebP profile picture under 2 MB', 400);
    }
    if (profilePicture && (typeof profilePicture !== 'string' || !IMAGE_DATA_URL.test(profilePicture) || profilePicture.length > MAX_PROFILE_IMAGE_LENGTH)) {
      throw new AppError('Profile picture must be PNG, JPG, or WebP and under 2 MB', 400);
    }
    const user = await createUser(name, email, passwordHash, role, profilePicture || null);
    const token = signToken(user.id);
    res.cookie(COOKIE_NAME, token, cookieOptions);
    res.status(201).json({
      message: "Registered successfully",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile_picture: user.profile_picture,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    throw err;
  }
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;
  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      profile_picture: user.profile_picture,
    },
  });
}

// Protected: returns the currently logged-in user (set by protect middleware)
export async function me(req, res) {
  const user = await findById(req.user.id);
  res.json({ user });
}

export async function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function updateProfile(req, res) {
  const profilePicture = req.body?.profilePicture;
  if (profilePicture !== null && (typeof profilePicture !== 'string' || !IMAGE_DATA_URL.test(profilePicture) || profilePicture.length > MAX_PROFILE_IMAGE_LENGTH)) {
    throw new AppError('Profile picture must be PNG, JPG, or WebP and under 2 MB', 400);
  }
  if (req.user.role !== 'admin' && !profilePicture) {
    throw new AppError('A profile picture is required for this account', 400);
  }
  const user = await updateProfilePicture(req.user.id, profilePicture);
  res.json({ message: 'Profile updated', user });
}
