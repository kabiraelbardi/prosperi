import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {
    
    if(req.method === "GET") {
        // db connexction
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        // storing fetched data into our database
        try {
            // inserting a record
            const results = await db.collection(DB_COLLECTIONS.brokers).find().toArray();
            // closing the database connection
            client.close();
            // returning one document
            res.status(200).json({message: "Success!", data: results[0]});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while fetching brokers collection!", error: error.message});
            return;
        }
    }

}