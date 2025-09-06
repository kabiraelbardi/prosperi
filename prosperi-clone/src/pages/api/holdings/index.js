import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling /api/holdings endpoint
export default async function handler(req, res) {

    // inserting one asset
    if(req.method == "POST") {
        // destructuring the request body
        const {
            user_id,
            owned_assets
        } = req.body;
        // if all elements are present
        if(user_id && owned_assets) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            try {
                // inserting a record
                const result = await db.collection(DB_COLLECTIONS.holdings).insertOne(req.body);
                // closing the database connection
                client.close();
                // return 201 "CREATED"
                res.status(201).json({message: "Holding new record created Successfully!"});
                return;
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error while inserting a new record!", error: error.message});
                return;
            }
        } else {
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Request body not correct !"});
            return;
        }
    }
}