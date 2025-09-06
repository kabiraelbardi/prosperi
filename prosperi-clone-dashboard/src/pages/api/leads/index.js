import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Getting all potential users emails
     */
    if(req.method == "GET") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // fetching all users
            // Attention: to add pagination after !
            const users = await db.collection(DB_COLLECTIONS.users).find({is_active: false}).project({email: 1}).toArray();
            // closing the database connection
            client.close();
            // return 200 "OK"
            res.status(200).json({message: "Data retreived Successfully!", data: users});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while fetching inactive users emails!", error: error.message});
            return;
        }
    }
}