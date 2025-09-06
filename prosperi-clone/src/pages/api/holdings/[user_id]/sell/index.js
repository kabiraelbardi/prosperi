import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;

// handling /api/holdings/{user_id}/sell endpoint
export default async function handler(req, res) {

    // hadling a POST request
    // adding new holding to the list of user's owned assets
    if(req.method == "POST") {
        // getting the user_id to fetch data for
        const { user_id } = req.query;
        // destructuring the request body
        const { id, symbol_name, name, type, logo, quantity, value, percentile_change } = req.body;
        // check user_id exist
        if(user_id) {
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // processing starts here
            try {
                // fetching current user holdings
                const userHoldings = await db.collection(DB_COLLECTIONS.holdings).findOne({user_id: user_id})
                // accessing the "USER" collection and inserting infos
                let ownedAssets = userHoldings.owned_assets;
                // if it's an old asset, we update the item on the array of owned_assets
                // looking for the item and updating it
                for(let i=0; i<ownedAssets.length; i++) {
                    // if asset found on the array
                    if( (ownedAssets[i].id == id) || (ownedAssets[i].symbol_name == symbol_name) ) {
                        // updating the quantity
                        ownedAssets[i].quantity -= quantity,
                        // updating the value
                        ownedAssets[i].value -= value;
                        // exit the loop
                        break;
                    }
                }
                // filtering the array
                // if any holding item has 0 in quantity we remove it from the array of owned assets
                ownedAssets = ownedAssets.filter(e => e.quantity > 0);                
                // pushing the new assets array into the database
                const result = await db.collection(DB_COLLECTIONS.holdings).updateOne(
                    {user_id: user_id}, 
                    {$set: {owned_assets: ownedAssets}}
                );
                // closing the database connection
                client.close();
                // return 201 "OK"
                res.status(200).json({message: "User Holdings updated Successfully!"});
                return;
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: error.message});
                return;
            }
        } else {
            // return 422 "UNPROCESSABLE_ENTITY"
            res.status(422).json({message: "A user_id must be given in order to lookup for a progress record !"});
            return;
        }
    }

}