import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";
import { ObjectId } from "mongodb";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

export default async function handler(req, res) {

    /**
     * Deleting by id
     */
    if(req.method == "DELETE") {
        const { id } = req.query;
        if(id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            try {
                // fetching all users
                // Attention: to add pagination after !
                const deleted = await db.collection(DB_COLLECTIONS.brokers).deleteOne({ _id: new ObjectId(id) });
                // closing the database connection
                client.close();
                // return 200 "OK"
                res.status(200).json({message: "Broker infos deleted Successfully!"});
                return;
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error while deleting brokers collection!", error: error.message});
                return;
            }
        } else {
            // return 404
            res.status(404).json({message: "URL params body not send correctly!", error: error.message});
            return;
        }
    }

    /**
     * Editing the broker infos
     */
    if(req.method == "PUT") {
        const { id } = req.query;
        if(id) {
            const { name, link, countries } = req.body;
            if(name && link && countries) {
                // creating a client cnx instance
                const client = await connectToDatabase(DB_URL);
                // connection to db
                const db = client.db();
                try {
                    // fetching all users
                    // Attention: to add pagination after !
                    const updated = await db.collection(DB_COLLECTIONS.brokers).findOneAndUpdate(
                        { _id: new ObjectId(id) }, 
                        { $set: { name: name, affiliate_link: link, countries: countries } }
                    );
                    // closing the database connection
                    client.close();
                    // return 200 "OK"
                    res.status(200).json({message: "Broker infos updated Successfully!"});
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
        } else {
            // return 404
            res.status(404).json({message: "URL params body not send correctly!", error: error.message});
            return;
        }
    }
}