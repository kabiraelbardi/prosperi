import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Getting the affiliate broker infos
     */
    if(req.method == "GET") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // fetching all users
            // Attention: to add pagination after !
            const users = await db.collection(DB_COLLECTIONS.brokers).find().toArray();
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

    /**
     * Editing the broker infos
     */
    if(req.method == "POST") {
        const { name, link, countries } = req.body;
        if(name && link && countries) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            try {
                // fetching all users
                // Attention: to add pagination after !
                const data = await db.collection(DB_COLLECTIONS.brokers).insertOne(
                    { name: name, affiliate_link: link, countries: countries }
                );
                // closing the database connection
                client.close();
                // return 200 "OK"
                res.status(200).json({message: "Broker infos added Successfully!"});
                return;
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error while fetching brokers collection!", error: error.message});
                return;
            }
        } else {
            // return 404
            res.status(404).json({message: "Request body not send correctly!", error: error.message});
            return;
        }
    }

}