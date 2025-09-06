import { checkEmailExists, createUser } from "@/services/UserService";
import { emailCollectSchema } from "@/validations/EmailCollectSchema";
import { useFormik } from "formik";
import { useRouter } from "next/router";
import { useState } from "react";

export function CollectEmailHookV2(props) {

    // if email found state
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // router
    const router = useRouter();

    // formik
    const formik = useFormik({
        initialValues: {
            email: ""
        },
        validationSchema: emailCollectSchema,
        onSubmit: async (values) => await collectEmailHandler(values.email)
    });

    // email collection processs
    async function collectEmailHandler(email) {
        // set isLoading true
        setIsLoading(true);
        // checking if email already exists
        // to not have duplicated emails
        checkEmailExists(email)
        .then(async (res) => {
            // if email found
            if(res) {
                setIsError(true);
                setIsLoading(false);
            } else {
                // storing user email temporarly
                // in local storage
                localStorage.setItem('lead', email);
                setIsLoading(false);
                props.nextStepHandler();
            }
        })
    }
    

    return { formik, isError, setIsError, isLoading }
}