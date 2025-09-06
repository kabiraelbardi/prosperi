import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/progress"
export default async function handler(req, res) {

    // handling a POST request
    // this post request will be sent only for new created acounts once !
    if(req.method === "POST") {
        // getting the user_id to setup
        // progress for
        const { user_id } = req.body;
        // check user_id exist
        if(user_id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // preparing next day midnight Date (unix)
            let next_time_stamp = new Date();
            next_time_stamp = next_time_stamp.setHours(24, 0, 0, 0);
            // accessing the "USER" collection and inserting infos
            const result = await db.collection(DB_COLLECTIONS.progress).insertOne({
                user_id: user_id,
                cash: 1000,
                streak: 0,
                current_course: 1,
                current_lesson: 0,
                next_reward_timestamp: next_time_stamp,
                total_invested_today: 0,
            });
            // return 201 "CREATED"
            res.status(201).json({message: "Account progress setup Completed!"});
            // closing the database connection
            client.close();
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "A user_id must be send in order to setup progress for the account !"});
            return;
        }
    }

    // updating the user progress values
    if(req.method === "PUT") {
        // getting data to update user progress database records
        /**
         * user_id: the user_id to update progress for ! 
         * cashToAdd: the new cash earned (to add it up on old cash)
         * streakToAdd: the new streak earned (to add it up on old cash)
         * current_course: number 
         * current_lesson: number
         */
        const { user_id, cashToAdd, streakToAdd, current_course, current_lesson } = req.body;
        console.log(req.body);
        // checking if all data is sent on request body
        if(user_id && cashToAdd && streakToAdd != undefined && current_course && current_lesson) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // getting the current progress of the user
            const curentProgress = await db.collection(DB_COLLECTIONS.progress).findOne({user_id: user_id});
            // if a user with the user_id is found
            if(curentProgress) {
                // updating the user progress
                try {
                    // updating the record
                    const result = await db.collection(DB_COLLECTIONS.progress).updateOne(
                        {user_id: user_id}, 
                        {
                            $set: {
                                cash: curentProgress.cash + cashToAdd,
                                streak: curentProgress.streak + streakToAdd,
                                current_course: current_course,
                                current_lesson: current_lesson
                            }
                        }
                    );
                    // closing the database connection
                    client.close();
                    // return 200 "OK"
                    res.status(200).json({message: "Account progress updated Successfully!"});
                    return;
                } catch(error) {
                    // closing the database connection
                    client.close();
                    // return 405 "METHOD_NOT_ALLOWED"
                    res.status(405).json({message: "An error occured while updating the user progress!", error: error.message});
                    return;
                }
            // if user with given id not found !
            } else {
                // closing the database connection
                client.close();
                // return 404
                res.status(404).json({message: "No user found with the giver user_id!"});
                return;
            }
        } else {
            // return 400 "BAD_REQUEST"
            res.status(404).json({message: "Request body not correct !"});
            return;
        }
    }
}