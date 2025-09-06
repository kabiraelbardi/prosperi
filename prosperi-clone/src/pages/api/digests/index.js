import { connectToDatabase } from "@/helpers/DbConnect";
import { getNewsFromBenzinga } from "@/services/DigestsService";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;
// loading CRON_ACCESS_SECRET from environment variables
const CRON_ACCESS_SECRET = process.env.CRON_ACCESS_SECRET;

/**
 * This file wil contains route /api/digest
 * which will play the role of a database feeder
 * (push news to "digets" collection 2 time a days) 
 */
export default async function handler(req, res) {

    if(req.method == "GET") {

        const { page, limit, lang } = req.query;

        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        // storing fetched data into our database
        try {
            // inserting a record
            const news = await db.collection(`digests-${lang}`).find()
            .sort({publishedAt: -1})
            .skip( (page > 0) ? ( page * +limit) : 0 )
            .limit(+limit)
            .toArray();
            const documentCollectionsCount = await db.collection(`digests-${lang}`).countDocuments();
            // closing the database connection
            client.close();
            res.status(200).json({message: "Success", data: news, count: documentCollectionsCount});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while fetching news!", error: error.message});
            return;
        }
    }
}