export interface LoginResponse {
  status: number;
  iserror: boolean;
  message: string;
  data: LoginResponseData;
}

export interface LoginResponseData {
  name: string;
  email: string;
  token: string;
}
