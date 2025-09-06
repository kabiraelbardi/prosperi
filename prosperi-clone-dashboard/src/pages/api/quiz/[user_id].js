import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Getting specefic user submited quiz data
     */
    if(req.method == "GET") {
        const { user_id } = req.query;
        if(user_id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            try {
                // fetching all users
                // Attention: to add pagination after !
                const userQuiz = await db.collection(DB_COLLECTIONS.questionnaire).findOne({user_id: user_id});
                // closing the database connection
                client.close();
                // return 200 "OK"
                res.status(200).json({message: "Data retreived Successfully!", data: userQuiz.quiz_data});
                return;
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error while fetching quiz data!", error: error.message});
                return;
            }
        } else {
            // return 404
            res.status(404).json({message: "Request query not correct!", error: error.message});
            return;
        }
    }
}