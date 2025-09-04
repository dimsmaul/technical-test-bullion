import { encryptedPassword } from "@/utils";
import unauth from "./unauth";
import type {
  RegisterBody,
  RegisterDataResponse,
  RegisterResponse,
} from "@/types/register.type";

export const registerApi = async (
  body: RegisterBody
): Promise<RegisterDataResponse> => {
  const formdata = new FormData();
  formdata.append("first_name", body.first_name);
  formdata.append("last_name", body.last_name);
  formdata.append("gender", body.gender);
  formdata.append("date_of_birth", body.date_of_birth);
  formdata.append("email", body.email);
  formdata.append("phone", body.phone);
  formdata.append("address", body.address);
  if (body.password)
    formdata.append("password", encryptedPassword(body.password));
  if (body.photo) formdata.append("photo", body.photo);

  const { data } = await unauth.post<RegisterResponse>(
    "auth/register",
    formdata,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return data.data;
};
