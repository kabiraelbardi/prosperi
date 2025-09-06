import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS, SM_CHANNELS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/visitors"
export default async function handler(req, res) {

    // getting visitors by channel
    if(req.method == "GET") {
        try {
            // connect to db
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // object to store users by channel
            let usersByChannel = {};
            for(let key in SM_CHANNELS) {
                // fetching list of visitors on a specefic channel
                const visitors = await db.collection(DB_COLLECTIONS.visitors).find({channel: SM_CHANNELS[key]}).toArray();
                usersByChannel[SM_CHANNELS[key]] = visitors;
            }
            // closing the database connection
            client.close();
            // return 201 "CREATED"
            res.status(201).json({message: "Visitors by channel Data collected Successfully!", data: usersByChannel});
        } catch (error) {
            // closing the database connection
            client.close();
            res.status(400).json({message: "Error while inserting visitor data!", error: error.message});
            // exit the handler
            return;
        }
    }
}