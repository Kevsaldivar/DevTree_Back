import { Request, Response } from "express";
import User from "../models/User";
import { hashPassword } from "../utils/auth";

export const createAccount = async (req: Request, res: Response) => {
  //User Email Validation
  const { email, password } = req.body;
  const userExist = await User.findOne({ email });  

  if (userExist) {
    return res
      .status(409)  
      .json({ error: "User with this email already exists" });
  }
  //Handle validation
  const { default: slug } = await import("slug");
  const handle = slug(req.body.handle, "");
  const handleExist = await User.findOne({ handle });

  if (handleExist) {
    return res.status(409).json({ error: "Handle already exists" });
  }
  //Create User
  const user = new User(req.body);
  user.password = await hashPassword(password);
  user.handle = handle;

  await user.save();
  return res.status(201).json({ message: "User created" });
};
