import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling the request "/api/broker-visitors/{country-code}"
export default async function handler(req, res) {

    // getting the right affiliate link
    // for the user, using the country code of login (user's location)
    if(req.method == "GET") {
        // destructuring request body
        const { country_code } = req.query;
        // if country_code exists
        if(country_code) {
            // connect to db
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // looking for the user in the collection
            const exist = await db.collection(DB_COLLECTIONS.brokers).findOne({ countries: country_code });
            // closing the database connection
            client.close();
            // if user_id found, that means that it's not the first user click
            if(exist) {
                // return 201 "CREATED"
                res.status(200).json({message: "User broker link click retreived Successfully!", found: true, data: exist});
            } else {
                // return 201 "CREATED"
                res.status(200).json({message: "User broker link click not found!", found: false, data: exist});
            }            
        } else {
            res.status(401).json({message: "Url params 'country_code' infos not correct!"});
            // exit the handler
            return;
        }
    }
}