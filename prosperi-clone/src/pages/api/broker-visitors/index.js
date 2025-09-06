import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/questionnaire"
export default async function handler(req, res) {

    if(req.method == "POST") {
        // destructuring request body
        const { user_id } = req.body;
        // checking if all elements are sent
        console.log(user_id);
        if(user_id) {
            // connect to db
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // looking for the user in the collection
            const exist = await db.collection(DB_COLLECTIONS.broker_visitors).findOne({user_id: user_id});
            // if user_id found, that means that it's not the first user click
            if(exist) {
                try {
                    // inserting a record in Questionnaire table with his new generated user_id
                    const result = await db.collection(DB_COLLECTIONS.broker_visitors).findOneAndUpdate({user_id: user_id}, {
                        $set : { last_click_time: ""+new Date() },
                        $inc : { click_count: 1 }
                    })
                    // closing the database connection
                    client.close();
                    // return 201 "CREATED"
                    res.status(201).json({message: "User broker link click updated Successfully!"});
                } catch (error) {
                    // closing the database connection
                    client.close();
                    res.status(400).json({message: "Error while updating broker link click data!"});
                    // exit the handler
                    return;
                }
            } else {
                try {
                    // inserting a record in Questionnaire table with his new generated user_id
                    const result = await db.collection(DB_COLLECTIONS.broker_visitors).insertOne({
                        user_id: user_id,
                        click_count: 1,
                        last_click_time: ""+new Date()
                    })
                    // closing the database connection
                    client.close();
                    // return 201 "CREATED"
                    res.status(201).json({message: "User broker link click inserted Successfully!"});
                } catch (error) {
                    // closing the database connection
                    client.close();
                    res.status(400).json({message: "Error while inserting broker link click data!"});
                    // exit the handler
                    return;
                }
            }            
        } else {
            res.status(401).json({message: "Body infos not correct!"});
            // exit the handler
            return;
        }
    }
    
}