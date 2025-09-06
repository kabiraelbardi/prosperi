import { object, string } from "yup";

export const emailCollectSchema = object({
    email: string().email("Please enter a valid email").required("Email is required!")
});