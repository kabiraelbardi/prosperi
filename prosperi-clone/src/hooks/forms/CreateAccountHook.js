import { storeLSData } from "@/helpers/LocalStorage";
import { setupProgress } from "@/services/ProgressService";
import { checkActiveAccountExists, createUser } from "@/services/UserService";
import { signupFormSchema } from "@/validations/SignupFormSchema";
import { useFormik } from "formik";
import { useState } from "react";

export function CreateAccountHook(props) {

    // if email found state
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // formik form management
    const formik = useFormik({
        initialValues: {
            email: "",
            username: "",
            password: "",
            passwordConfirm: ""
        },
        validationSchema: signupFormSchema,
        onSubmit: (values) => SignUpUser(values.email, values.username, values.password)
    });

    // creating a user account
    async function SignUpUser(email, username, password) {
        setIsLoading(true);
        let result = await checkActiveAccountExists(email)
        .then(async (res) => {
            // if email found
            if(res) {
                setIsError(true);
                setIsLoading(false);
            } else {
                // creating a new active user
                await createUser(email, true, true, username, password)
                    .then(async (res) => {
                        // reseting form
                        formik.resetForm();
                        // trigering event for the parent
                        // to go to next step
                        props.nextStep();
                        // preparing the work space for that user if created successfully
                        // the progress (cash, streak, course)
                        await setupProgress(res.user_id)
                            .then(res => {
                                // set is loading false
                                setIsLoading(false);
                                // store email temporarely on locale storage
                                // for next upsell
                                storeLSData('email', email);
                            })
                            .catch(err => {
                                console.log(err);
                            })
                    })
                .catch(error => {
                    alert(error);
                });
            }
        }) 
    }
    

    return { formik, isError, setIsError, isLoading }
}