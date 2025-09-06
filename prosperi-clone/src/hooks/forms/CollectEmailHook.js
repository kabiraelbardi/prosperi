import { insertQuizData } from "@/services/QuestionnaireService";
import { checkEmailExists, createUser } from "@/services/UserService";
import { emailCollectSchema } from "@/validations/EmailCollectSchema";
import { useFormik } from "formik";
import { useRouter } from "next/router";
import { useState } from "react";

export function CollectEmailHook(quizData, newsSelected) {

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
                // inserting data into database
                await createUser(email, newsSelected)
                .then(res => {
                    // create an inactive account
                    insertQuizData(email, quizData, res.user_id)
                    .then(res => {
                        setIsLoading(false);
                        // redirect to selling page after quiz data
                        // is stored successfully
                        router.replace("/selling-page");
                    })
                    .catch(err => console.log("error : ", err));      
                })
                .catch(err => {
                    console.log("error :", err);
                });
            }
        })
    }
    

    return { formik, isError, setIsError, isLoading }
}