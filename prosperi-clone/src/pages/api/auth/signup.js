import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/auth/signup"
export default async function handler(req, res) {
    
    // if it's a POST request only
    if(req.method === 'POST') {
        // destructuring email and password
        // from the request body
        const { email, username, password, is_active, is_news_active, is_news_letter_active, active } = req.body;
        // check if email and password are received
        // form validation already done on frontend
        // we can add it here to later hahaha
        if(email) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // find if account exist
            const user = await db.collection(DB_COLLECTIONS.users).findOne({email: email});
            // if user exists
            // we update it's record
            if(user) {
                try {
                    const result = await db.collection(DB_COLLECTIONS.users).findOneAndUpdate(
                        {email: user.email},
                        {
                            $set: {
                                username: username,
                                password: password,
                                is_active: true
                            }
                        }
                    );
                    // closing the database connection
                    client.close();
                    // return 201 "CREATED"
                    res.status(201).json({message: "User Account Infos Updated Successfully!", user_id: result.value._id });
                    return;
                } catch (error) {
                    // closing the database connection
                    client.close();
                    res.status(400).json({message: "Error occured while creating new user account!"});
                    return;
                }
            } else {
                try {
                    // accessing the "USER" collection and inserting infos
                    // if found replace else insert
                    const result = await db.collection(DB_COLLECTIONS.users).insertOne({
                        email: email,
                        username: username,
                        password: active? password: password,
                        is_active: active? true: is_active,
                        is_news_active: is_news_active,
                        is_news_letter_active: is_news_letter_active
                    });
                    // closing the database connection
                    client.close();
                    // return 201 "CREATED"
                    res.status(201).json({message: "User Account Created Successfully!", user_id: result.insertedId });
                    return;
                } catch (error) {
                    // closing the database connection
                    client.close();
                    res.status(400).json({message: "Error occured while creating new user account!"});
                    return;
                }
            }
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "Please enter both your email and password!"});
            return;
        }
    }

    // updating is_news active to true
    // upsell
    if(req.method === 'PUT') {
        // destructuring email and password
        // from the request body
        const { email, is_news_active } = req.body;
        // check if email and password are received
        // form validation already done on frontend
        // we can add it here to later hahaha
        if(email) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // find if account exist
            try {
                const result = await db.collection(DB_COLLECTIONS.users).findOneAndUpdate(
                    {email: email}, {$set: {is_news_active: is_news_active}}
                );
                // closing the database connection
                client.close();
                // return 201 "CREATED"
                res.status(201).json({message: "is_news_active Updated Successfully!"});
                return;
            // if user exists
            // we update it's record
            } catch (error) {
                // closing the database connection
                client.close();
                res.status(400).json({message: "Error occured while updating is_news_active upsel !"});
                return;
            }
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "email not found to update is_news_active !"});
            return;
        }
    }
}