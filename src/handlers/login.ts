import { Request, Response } from "express";
import User from "../models/User";
import { checkPassword } from "../utils/auth";

export const login = async (req: Request, res: Response) => {
  //User Validation
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ error: "User does not exist" });
  }

  //Password Validation
  const isPasswordCorrect = await checkPassword(password, user.password);
  if (!isPasswordCorrect) {
    return res.status(401).json({ error: "Incorrect password" }); 
  }

  //Login successful
  return res.status(200).json({ message: "Login successful" });
};
