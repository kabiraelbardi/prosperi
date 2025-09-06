import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import VisitorsPage from "@/components/visitors/VisitorsPage";
import { VisitorsProvider } from "@/context/VisitorsContext";
import { getServerSession } from "next-auth";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Visitors() {

    // getting session data
    const { data: session, status } = useSession();
    const router = useRouter();

    /**
     * Client side redirection
     * if user is not an admin he cannot see /visitors page !
     */
    useEffect(() => {
        if(session) {
            if(session.user.name.split('|')[2] != "admin") {
            router.push("/dashboard");
            }
        }
    }, [status]);
    

    if(status != "authenticated") return <TwoCircularBars />

    return (
        <VisitorsProvider>
            <VisitorsPage/>
        </VisitorsProvider> 
    );
}


export async function getServerSideProps(context) {
    // checkinh if a valid session exist
    // in the request content (validating the cookie data)
    // pre-build in by next-auth
    const session = await getServerSession(context.req, context.res, {});


    // if user don't have the news section active
    if(session.user.name.split('|')[2] != "admin") {
        // we redirect to the /simulator page
        return {
            redirect: {
                destination: '/dashboard',
                permanent: false
            }
        }
    }

    return {
        props: {}
    }

}