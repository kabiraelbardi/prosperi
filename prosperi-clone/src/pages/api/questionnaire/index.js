import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/questionnaire"
export default async function handler(req, res) {

    /**
     * This route shouldn't be protected by a jwt token
     * because it's used before a user have an account !
     */

    // handling a POST request
    if(req.method === "POST") {
        // getting questionnaire data
        // from the request body
        const { email, questionnaireData, user_id } = req.body;
        // object not undefined
        if(email && questionnaireData && user_id) {
            // connect to db
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // inserting a record in Questionnaire table with his new generated user_id
            const createdUser = await db.collection(DB_COLLECTIONS.questionnaire).insertOne({
                user_id: user_id,
                quiz_data: questionnaireData
            });
            // closing the database connection
            client.close();
            // return 201 "CREATED"
            res.status(201).json({message: "Questionnaire Data inserted Successfully!"});
        } else {
            // return 401 "UNAUTHORIZED"
            res.status(401).json({message: "Body infos not correct!"});
            // exit the handler
            return;
        }        
    }
    
}