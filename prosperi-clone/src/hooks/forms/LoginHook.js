import { loginFormSchema } from "@/validations/LoginFormSchema";
import { useToast } from "@chakra-ui/react";
import { useFormik } from "formik";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { useState } from "react";

export function LoginHook() {

    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const toast = useToast();
    
    // router
    const router = useRouter();
    // sign in a user
    async function SignInUser(email, password) {
        // is Loading
        setIsLoading(true);
        // sign in using next-auth
        const result = await signIn('credentials', {
            redirect: false,
            email: email,
            password: password
        })
        // the result object contains an error attribute
        // which is undefined in case of a success login
        // and contains the error msg other case 
        if(!result.error) {
            // is loading finish
            setIsLoading(false);
            // success login
            router.replace("/simulator");
        } else {
            // set is Error
            setIsError(true);
            // is loading finish
            setIsLoading(false);
            // is error toast
            toast({
                description: "Wrong Credentials !",
                status: 'error',
                duration: 3000,
                isClosable: true,
                position: "top"
            });
        }
    }

    // form handling with formik
    const formik = useFormik({
        validationSchema: loginFormSchema,
        initialValues: {
            email: "",
            password: ""
        },
        onSubmit: values => SignInUser(values.email, values.password)
    })

    return { formik, isLoading, isError }
}