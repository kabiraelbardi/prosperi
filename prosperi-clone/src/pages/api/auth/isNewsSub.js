import { connectToDatabase } from "@/helpers/DbConnect";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {
    
    // // protecting the route only for active sessions
    // if(!routeProtection(req)) {
    //     // return 401 "UNAUTHORIZED"
    //     res.status(401).json({message: "Protected resource for authenticated users only!"});
    //     return;
    // }

    // handling POST request
    if(req.method === "POST") {
        // getting email from request body
        const { email } = req.body;
        // if email not undefined
        if(email) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // checking if email already exists
            const user = await db.collection('users').findOne({email: email});
            // if user found in the database
            if(user) {
                // check if he has payed news
                if(user.is_news_active) {
                    // closing the database connection
                    client.close();
                    res.status(200).json(true);
                } else {
                    // closing the database connection
                    client.close();
                    res.status(200).json(false);
                }
            // if user not found on db
            } else {
                // closing the database connection
                client.close();
                res.status(404).json({message: "User not found on the database!"});
                return;
            }
        }
    }
}