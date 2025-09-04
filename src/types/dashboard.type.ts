// User List
export interface UserListResponse {
  status: number;
  iserror: boolean;
  message: string;
  data: UserDataResponse[];
}

export interface UserDataResponse {
  _id: string;
  name: string;
  gender: string;
  date_of_birth: Date;
  email: string;
  photo: string;
  phone: string;
  address: string;
}

// User Details
export interface UserDetailsResponse {
  status: number;
  iserror: boolean;
  message: string;
  data: UserDataDetailResponse;
}

export interface UserDataDetailResponse {
  _id: string;
  first_name: string;
  last_name: string;
  gender: "male" | "female";
  date_of_birth: Date;
  email: string;
  photo: string;
  phone: string;
  address: string;
}
