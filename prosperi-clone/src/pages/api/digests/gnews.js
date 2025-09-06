import { connectToDatabase } from "@/helpers/DbConnect";
import { getNewsFromGNews } from "@/services/DigestsService";
import { NEWS_KEYWORDS, NEWS_SUPPORTED_LANGS } from "@/utils/statics";
import { sleep } from "@/utils/utilFunctions";

// loading DB_URL from environment variables
const DB_URL = process.env.DB_URL;
// loading CRON_ACCESS_SECRET from environment variables
const CRON_ACCESS_SECRET = process.env.CRON_ACCESS_SECRET;

/**
 * This file wil contains route /api/digest/gnews
 * which will play the role of a database feeder
 * (push news to "digets" collection 2 time a days) 
 */
export default async function handler(req, res) {

    // inserting data into database
    if(req.method == "GET") {
        // we will be looping on all supported languages
        // fetching ralated data from API
        // then storing it into the corresponding database collection
        for(let i=0; i<NEWS_SUPPORTED_LANGS.length; i++) {
            // getting the current language
            let currentLang = NEWS_SUPPORTED_LANGS[i];
            console.log("--------------- language : ", currentLang);
            // preparing data (all keywords) for a specific language
            let DATA_LANG = [];
            // looping now through keywords
            for(let j=0; j<NEWS_KEYWORDS.length; j++) {
                // getting the current keyword
                let currentKeyword = NEWS_KEYWORDS[j];
                console.log("key word: ", currentKeyword);
                // sending the GET request to GNEWS API
                // so we can get news related to a specific
                // keyword & languge !
                try {
                    let data = await getNewsFromGNews(currentKeyword, currentLang)
                                .then(res => res.articles)
                                .catch(err => {
                                    throw new Error(err);
                                });
                    DATA_LANG.push(...data);
                    await sleep(3000);
                } catch(error) {
                    // return 400 "BAD_REQUEST"
                    res.status(400).json({message: "Error while fetching data from GNEWS Api!", error: error.message});
                    return;
                }
            }
            // after all keywords news get collected
            // it's time now to store them into database
            // each news_language has it's own collection
            // creating a client cnx instance
            const client = await connectToDatabase(DB_URL);
            // connection to db
            const db = client.db();
            // storing fetched data into our database
            try {
                console.log("Records numbers to inserted : ", DATA_LANG.length);
                // inserting a record
                const result = await db.collection(`digests-${currentLang}`).insertMany(DATA_LANG);
                // closing the database connection
                client.close();
                
            } catch (error) {
                // closing the database connection
                client.close();
                // return 400 "BAD_REQUEST"
                res.status(400).json({message: "Error while inserting news!", error: error.message});
                return;
            }
        }
        // return 201 CREATED
        res.status(201).json({message: `All languages Digests inserted successfully!`});
        return;
    }
}