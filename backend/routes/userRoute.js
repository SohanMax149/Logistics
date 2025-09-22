import express from "express";
import { registerUser, loginUser, getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/userController.js";

import { protect, admin } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/", protect, getAllUsers);
router.get("/:id", protect, getUserById);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);

export default router;
