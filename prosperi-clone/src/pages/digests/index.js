import Spotlights from "@/components/digests/Spotlights";
import { connectToDatabase } from "@/helpers/DbConnect";
import { getSession } from "next-auth/react";
// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default function Digests() {
    return (
        <>
            <Spotlights />
        </>
    );
}



export async function getServerSideProps(context) {
    // checkinh if a valid session exist
    // in the request content (validating the cookie data)
    // pre-build in by next-auth
    const session = await getSession({req: context.req});

    // creating a client cnx instance
    const client = await connectToDatabase(DB_URL);
    // connection to db
    const db = client.db();
    // checking if email already exists
    const user = await db.collection('users').findOne({email: session.user.email});


    // if user don't have the news section active
    if(!user.is_news_active) {
        // we redirect to the /simulator page
        return {
            redirect: {
                destination: '/simulator',
                permanent: false
            }
        }
    }

    return {
        props: {}
    }

}