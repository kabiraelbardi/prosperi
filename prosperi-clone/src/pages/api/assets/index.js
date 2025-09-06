import { connectToDatabase } from "@/helpers/DbConnect";
import { getMarketStackAssetData } from "@/services/AssetsService";
import { assets } from "@/utils/data/assets";
import { DB_COLLECTIONS } from "@/utils/statics";
import { sleep } from "@/utils/utilFunctions";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling /api/assets endpoint

export default async function handler(req, res) {
    
    /**
     * This function will get data from MARKET_STACK_API
     * and update the database with new up to date data
     */
    if(req.method == "GET") {
        // array that will contains assets data
        const DATA = [];
        try {
            // importing all assets symbols 
            // that we will need to fetch from MARKETSTACK API
            for(let i=0; i<assets.length; i++) {
                await getMarketStackAssetData(assets[i].symbol_name)
                .then( res => {
                    console.log(`${i} : ${res.data}`);
                    DATA.push({
                        id: assets[i].id,
                        price: res.data[0].close,
                        history: res.data.map(e => {
                            return {
                                date: e.date.split('T')[0],
                                price: e.close 
                            }
                        })
                    })
                })
                .catch(err => {
                    throw new Error(err);
                });
                sleep(2000);
            }
        } catch (error) {
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while fetching data from MARKET STACK Api!", error: error.message});
            return;
        }
        // db connection
        // creating a client cnx instance
        const client = await connectToDatabase(DB_URL);
        // connection to db
        const db = client.db();
        // storing fetched data into our database
        try {
            // clearing the collection and inserting new data
            const cleared = await db.collection(DB_COLLECTIONS.assets_prices).deleteMany();
            // inserting a record
            const result = await db.collection(DB_COLLECTIONS.assets_prices).insertMany(DATA);
            // closing the database connection
            client.close();
            res.status(200).json({message: "Assets new prices inserted successfully!"});
            return;
        } catch (error) {
            // closing the database connection
            client.close();
            // return 400 "BAD_REQUEST"
            res.status(400).json({message: "Error while inserting a new assets prices!", error: error.message});
            return;
        }
    }
}