import { object, ref, string } from "yup";

export const signupFormSchema = object({
    email: string().email("Please enter a valid email").required("Email is required!"),
    username: string().min(3, "Must contains 3 characters at least").required("Choose a username!"),
    password: string().min(6, "Password must contains at least 6 characters!").required("Password is required!"),
    passwordConfirm: string().required('Please retype your password.').oneOf([ref('password')], "Your passwords do not match!")
});