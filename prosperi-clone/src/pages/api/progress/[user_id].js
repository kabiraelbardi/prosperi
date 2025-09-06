import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/progress"
export default async function handler(req, res) {

    // handling a GET request
    if(req.method == "GET") {
        // getting the user_id to fetch data for
        const {user_id} = req.query;
        // check user_id exist
        if(user_id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // accessing the "USER" collection and inserting infos
            const userProgress = await db.collection(DB_COLLECTIONS.progress).findOne({user_id: user_id});
            // if record with user_id is found
            if(userProgress) {
                // return 201 "OK"
                res.status(200).json({message: "Success", data: userProgress});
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

    // handling a POST request
    // update user cash
    if(req.method == "POST") {
        // getting the user_id to fetch data for
        const {user_id} = req.query;
        // request body
        const {cash_to_add_reduce} = req.body;
        // check user_id exist
        if(user_id && cash_to_add_reduce) {
            try {
                // creating a client cnx instance
                const client = await connectToDatabase(DB_URL);
                // connection to db
                const db = client.db();
                // accessing the "USER" collection and inserting infos
                const result = await db.collection(DB_COLLECTIONS.progress).updateOne({user_id: user_id}, {$inc: {cash: cash_to_add_reduce}});
                // closing the database connection
                client.close();
                // return 201 "OK"
                res.status(200).json({message: "User cash updated successfully !"});
                return;
            } catch(error) {
                // closing the database connection
                client.close();
                // return
                res.status(400).json({message: "Error occured while reducing the cash of the given user!", error: error.message});
                return;
            }
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "Request body or params not sent correctly!"});
            return;
        }
    }

    // handling a put request
    if(req.method == "PUT") {
        // getting the user_id to fetch data for
        const {user_id} = req.query;
        // request body
        const {next_reward_timestamp, total_invested_today, streak, reset} = req.body;
        // check user_id exist
        if(user_id && (next_reward_timestamp || total_invested_today != undefined || streak || reset)) {
            try {
                // creating a client cnx instance
                const client = await connectToDatabase(DB_URL);
                // connection to db
                const db = client.db();
                // accessing the "USER" collection and inserting infos
                if(next_reward_timestamp) {
                    const result = await db.collection(DB_COLLECTIONS.progress).updateOne(
                        {user_id: user_id}, 
                        {$set: {next_reward_timestamp: next_reward_timestamp}}
                    );
                    // closing the database connection
                    client.close();
                    // return 201 "OK"
                    res.status(200).json({message: "User next reward updated successfully !"});
                }
                else if(total_invested_today != undefined) {
                    const result = await db.collection(DB_COLLECTIONS.progress).updateOne(
                        {user_id: user_id}, 
                        {$inc: {total_invested_today: total_invested_today}}
                    );
                    // closing the database connection
                    client.close();
                    // return 201 "OK"
                    res.status(200).json({message: "User daily investement value updated successfully !"});
                }
                else if(streak) {
                    const result = await db.collection(DB_COLLECTIONS.progress).updateOne(
                        {user_id: user_id}, 
                        {$inc: {streak: 1}}
                    );
                    // closing the database connection
                    client.close();
                    // return 201 "OK"
                    res.status(200).json({message: "User Win streaks value updated successfully !"});
                }
                else if(reset) {
                    const result = await db.collection(DB_COLLECTIONS.progress).updateOne(
                        {user_id: user_id},
                        {$set: {total_invested_today: 0}}
                    );
                    // closing the database connection
                    client.close();
                    // return 201 "OK"
                    res.status(200).json({message: "User daily investement resetd to Zero successfully !"});
                }
                return;
            } catch(error) {
                // closing the database connection
                client.close();
                // return
                res.status(400).json({message: "Error occured while reducing the cash of the given user!", error: error.message});
                return;
            }
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "Request body or params not sent correctly!"});
            return;
        }
    }


}