import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg"];

export const updateFormSchema = z
  .object({
    first_name: z.string("Required").min(2, "Required"),
    last_name: z.string("Required").min(2, "Required"),
    gender: z.enum(["male", "female"], "Required"),
    date_of_birth: z.date("Required"),
    email: z.email("Required"),
    phone: z.string("Required").min(10, "Required").max(15),
    address: z.string("Required").min(5, "Required").max(200),
    photo: z
      .file()
      .min(1, "Required")
      .max(MAX_FILE_SIZE, "Maksimal ukuran file adalah 5MB")
      .mime(ACCEPTED_IMAGE_TYPES, "Hanya file .jpg atau .jpeg yang diterima")
      .optional()
      .or(z.literal(null)),
    password: z
      .string("Required")
      .min(8, { message: "Kata sandi harus minimal 8 karakter" })
      .regex(/[A-Z]/, {
        message: "Kata sandi harus mengandung setidaknya satu huruf kapital",
      })
      .regex(/[a-z]/, {
        message: "Kata sandi harus mengandung setidaknya satu huruf kecil",
      })
      .regex(/[0-9]/, {
        message: "Kata sandi harus mengandung setidaknya satu angka",
      })
      .optional()
      .or(z.literal("")),
    confirm_password: z
      .string("Required")
      .min(8, "Passwords tidak sama")
      .optional()
      .or(z.literal("")),
    
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords tidak sama",
    path: ["confirm_password"],
  });
