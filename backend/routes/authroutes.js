import express from "express";
import { UserSignup } from "../controllers/authController.js";

export const router=express.Router();
router.post("/signup",UserSignup);

