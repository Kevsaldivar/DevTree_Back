import bcrypt from "bcrypt";
//Hash password
export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

//Check password
export const checkPassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};
