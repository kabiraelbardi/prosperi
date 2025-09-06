import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Getting all submited quizes
     */
    if(req.method == "GET") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // getting number of active users on the app
            const nbrActiveUsers = await db.collection(DB_COLLECTIONS.users).countDocuments({is_active: true});
            // getting number of inactive users on the app
            const nbrInactiveUsers = await db.collection(DB_COLLECTIONS.users).countDocuments({is_active: false});
            // getting number of inactive users on the app
            const nbrVisitors = await db.collection(DB_COLLECTIONS.visitors).countDocuments();
            // getting the total number of clicks done by all users
            const total_clicks = await db.collection(DB_COLLECTIONS.broker_visitors).aggregate([
                { 
                    $group: { 
                        _id : null, 
                        sum : { $sum: "$click_count" } 
                    }
                }
            ]).toArray();
            // closing the database connection
            client.close();
            // return 200 "OK"
            res.status(200).json({message: "Data retreived Successfully!", data: {
                active_users: nbrActiveUsers,
                inactive_users: nbrInactiveUsers,
                visitors: nbrVisitors,
                total_clicks: total_clicks[0].sum
            }});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while fetching quiz data!", error: error.message});
            return;
        }
    }
}