
import express from "express";
import { signup, login } from "../Controller/userController.js";

const router = express.Router();

// GET Route
router.get("/", (req, res) => {
    res.send("User API Working!");
});

// Signup Route
router.post("/signup", signup);

// Login Route
router.post("/login", login);

export default router;
