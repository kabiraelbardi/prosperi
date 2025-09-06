import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling /api/holdings/{user_id} endpoint
export default async function handler(req, res) {
    
    // handling a GET request
    // fetching a specific user holdings
    if(req.method == "GET") {
        // getting the user_id to fetch data for
        const { user_id } = req.query;
        // check user_id exist
        if(user_id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // accessing the "USER" collection and inserting infos
            const userHoldings = await db.collection(DB_COLLECTIONS.holdings).findOne({user_id: user_id});
            // if record with user_id is found
            if(userHoldings) {
                // return 201 "OK"
                res.status(200).json({message: "Success", data: userHoldings});
            } else {
                // return 404 "NOT FOUND"
                res.status(404).json({message: "No record found with given user_id !"});
            }
            // closing the database connection
            client.close();
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "A user_id must be given in order to lookup for a progress record !"});
        }
        return;
    }

}