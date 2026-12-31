import express from "express";
import memberController from "./controller/member.controller";

const router = express.Router();

// Member
router.post("/signup", memberController.signup);
router.post("/login", memberController.login);

export default router;
