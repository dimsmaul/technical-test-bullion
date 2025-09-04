import type {
  RegisterBody,
  RegisterDataResponse,
  RegisterResponse,
} from "@/types/register.type";
import auth from "./auth";
import type {
  UserDetailsResponse,
  UserDataResponse,
  UserListResponse,
  UserDataDetailResponse,
} from "@/types/dashboard.type";

export const userListApi = async (params: {
  offset: number;
  limit: number;
}): Promise<UserDataResponse[]> => {
  const { data } = await auth.get<UserListResponse>("admin", { params });
  return data.data;
};

// TODO: user details
export const userDetailsApi = async (
  id: string
): Promise<UserDataDetailResponse> => {
  const { data } = await auth.get<UserDetailsResponse>(`admin/${id}`);
  return data.data;
};

// TODO: user update

export const userUpdateApi = async (
  id: string,
  body: RegisterBody
): Promise<RegisterDataResponse> => {
  const { data } = await auth.put<RegisterResponse>(`admin/${id}/update`, body);
  return data.data;
};

// TODO: user delete

export const userDeleteApi = async (id: string): Promise<void> => {
  await auth.delete(`admin/${id}/delete`);
};