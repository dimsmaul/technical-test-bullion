import { encryptedPassword } from "@/utils";
import unauth from "./unauth";
import type { LoginResponse, LoginResponseData } from "@/types/login.type";

export const loginApi = async (
  email: string,
  password: string
): Promise<LoginResponseData> => {
  const newbody = {
    email,
    password: encryptedPassword(password),
  };

  const { data } = await unauth.post<LoginResponse>("auth/login", newbody);
  return data.data;
};
