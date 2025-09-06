import AffiliatePage from "@/components/affiliates/AffiliatePage";
import { getServerSession } from "next-auth";

export default function Affiliates() {

    return (
        <AffiliatePage />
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