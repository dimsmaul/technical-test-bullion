export interface RegisterBody {
  first_name: string;
  last_name: string;
  gender: 'male' | 'female';
  date_of_birth: string;
  email: string;
  phone: string;
  address: string;
  password?: string;
  photo?: File | null;
}

export interface RegisterResponse {
  status: number;
  iserror: boolean;
  message: string;
  data: RegisterDataResponse;
}

export interface RegisterDataResponse {
  name: string;
  email: string;
}
