import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/questionnaire"
export default async function handler(req, res) {

    if(req.method == "POST") {
        // destructuring request body
        const { channel, city, country, region, time_zone, latitude, longitude } = req.body;
        // checking if all elements are sent
        if(channel && city && country && region && time_zone && latitude && longitude) {
            try {
                // connect to db
                // creating a client cnx instance
                const client = await connectToDatabase(DB_URL);
                // connection to db
                const db = client.db();
                // inserting a record in Questionnaire table with his new generated user_id
                const result = await db.collection(DB_COLLECTIONS.visitors).insertOne(req.body);
                // closing the database connection
                client.close();
                // return 201 "CREATED"
                res.status(201).json({message: "Visitor Data inserted Successfully!"});
            } catch (error) {
                // closing the database connection
                client.close();
                res.status(400).json({message: "Error while inserting visitor data!"});
                // exit the handler
                return;
            }
        } else {
            res.status(401).json({message: "Body infos not correct!"});
            // exit the handler
            return;
        }
    }
    
}