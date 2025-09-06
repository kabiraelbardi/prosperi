import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling /api/assets/all endpoint
/**
 * Inserting an array of assets to make it easy to
 * fill the database !
 */
export default async function handler(req, res) {
    
    // fetching all records
    if(req.method == "GET") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // fetching all users who clicked the broker link
            // Joining two collections !
            const assets = await db.collection(DB_COLLECTIONS.assets).aggregate([
                {$lookup: {
                    from: 'assets_prices',
                    localField: 'id',
                    foreignField: 'id',
                    as: 'priceInfo',
                  },
                },
                {$unwind : {
                        path: "$priceInfo", 
                        preserveNullAndEmptyArrays: false
                    }
                }
            ]).toArray();
            // closing the database connection
            client.close();
            // return 201 "OK"
            res.status(200).json({message: "Success", data: assets});
        } catch (error) {
            // closing the database connection
            client.close();
            // return 404 "NOT FOUND"
            res.status(404).json({message: "Error occured while fetching data!", error: error.message});
        }
    }

    // inserting an array of assets in one time
    if(req.method == "POST") {
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        try {
            // inserting a record
            const result = await db.collection(DB_COLLECTIONS.assets).insertMany(req.body);
            // closing the database connection
            client.close();
            // return 201 "CREATED"
            res.status(201).json({message: "The list of new assets is created Successfully!"});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Request body not correct !", error});
            return;
        }
    }

    //updating the values of all assets prices by a percentage
    if(req.method == "PUT") {
        // destructuring the request body
        const { percentage, isUp } = req.body;
        // if request body data is correct
        if(percentage && isUp != undefined) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            try {
                // checking if we'll increment or decrement values
                if(isUp) {
                    // calculating the factor to multiply according to the percentage
                    let factor = 1 + (percentage/100);
                    // incrementing values
                    const result = await db.collection(DB_COLLECTIONS.assets).updateMany(
                        {}, 
                        { $mul: { price: factor } }
                    );
                } else {
                    // calculating the factor to multiply according to the percentage
                    let factor = 1 - (percentage/100);
                    // decrementing values
                    const result = await db.collection(DB_COLLECTIONS.assets).updateMany(
                        {}, 
                        { $mul: { price: factor } }
                    );
                }
                // closing the database connection
                client.close();
                // return 200 "OK"
                res.status(200).json({message: "Assets prices updated Successfully!"});
                return;
            } catch(error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error occured while updating assets prices !", error: error.message});
                return;
            }
        } else {
            // return 400 "BAD_REQUEST"
            res.status(404).json({message: "Request body not correct !"});
            return;
        }
    }
}