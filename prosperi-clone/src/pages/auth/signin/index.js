import { getCurrentLanguage, switchLanguage } from "@/helpers/LanguageSwitcher";
import { getSession } from "next-auth/react";
import { useEffect } from "react";
import dynamic from "next/dynamic";

const LoginPage = dynamic(() => import('@/components/auth/LoginPage'), {
  ssr: false
});


export default function SignIn() {


    useEffect(() => {
        // adding a local storage initial value
        // for the language, only if no language exists
        let currentLang = getCurrentLanguage();
        if(currentLang == null) {
            switchLanguage("english");
        }
    }, []);


    return (
        <>
            <LoginPage/>
        </>
    );
}


export async function getServerSideProps(context) {
    // checkinh if a valid session exist
    // in the request content (validating the cookie data)
    // pre-build in by next-auth
    const session = await getSession({req: context.req});

    // if user not authenticated
    // we stay at the signin page
    if(!session) {
        return {
            props: {},
        };
    }

    // if user is authenticated
    // we redirect to the /simulator page
    return {
        redirect: {
            destination: '/simulator',
            permanent: false
        }
    };

}