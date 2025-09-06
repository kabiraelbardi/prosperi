import { object, string } from "yup";

export const loginFormSchema = object({
    email: string().email("Please enter a valid email").required("Email is required!"),
    password: string().required("Password is required!")
});