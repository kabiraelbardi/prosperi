import { MongoClient } from "mongodb";


export async function connectToDatabase(url) {
    // new client instance
    const client = await MongoClient.connect(url);
    // returning connetcion instance
    return client;
}


