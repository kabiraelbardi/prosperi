import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Getting the users who clicked the broker link
     */
    if(req.method == "GET") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // fetching all users who clicked the broker link
            // Joining two collections !
            const users = await db.collection(DB_COLLECTIONS.broker_visitors).aggregate([
                {$set: {user_id: {$toObjectId: "$user_id"} }}, 
                {$lookup: {
                    from: 'users',
                    localField: 'user_id',
                    foreignField: '_id',
                    as: 'userInfo',
                  },
                },
                {$unwind : {
                        path: "$userInfo", 
                        preserveNullAndEmptyArrays: false
                    }
                }
            ]).toArray();
            // closing the database connection
            client.close();
            // return 200 "OK"
            res.status(200).json({message: "Broker retreived Successfully!", data: users});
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