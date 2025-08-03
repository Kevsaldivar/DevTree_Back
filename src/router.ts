import { Router } from "express";
import { body } from "express-validator";
import { createAccount } from "./handlers/CreateAccount";
import { handleInputErrors } from "./middlewares/validation";
import { login } from "./handlers/login";
const router = Router();

router.post(
  "/auth/register",
  body("handle").notEmpty().withMessage("Handle is required"),
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Email is required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password is too short (minimum is 8 characters)"),
  handleInputErrors,
  createAccount
);   

router.post(
  "/auth/login",
  body("email").isEmail().withMessage("Email is not valid"),
  body("password").notEmpty().withMessage("Password is required"),
  handleInputErrors,
  login
);

export default router;
