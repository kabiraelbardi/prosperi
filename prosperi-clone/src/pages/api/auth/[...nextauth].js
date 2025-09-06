import { connectToDatabase } from "@/helpers/DbConnect";
import { DB_COLLECTIONS } from "@/utils/statics";
import NextAuth from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";

export default NextAuth(({
    session: {
        strategy: "jwt",
        // session expires in 1 hour
        maxAge: 1 * 60 * 60,
    },
    pages: {
        signIn: "/auth/signin"
    },
    providers: [
        CredentialsProvider({
            async authorize(credentials) {
                
                console.log("cred ===> ", credentials);
                // creating a client cnx instance
                const client = await connectToDatabase(process.env.DB_URL);
                
                console.log("client ===> ", client);
                // connection to db
                const db = client.db();
                console.log("db ===> ", db);
                // checking if email already exists
                const user = await db.collection(DB_COLLECTIONS.users).findOne({email: credentials.email});
                // if email exists we see if password is correct
                console.log("user ===> ", user);
                if(user) {
                    const isValid = credentials.password == user.password;
                    // if password is wrong
                    if(!isValid) {
                        // closing connection
                        client.close();
                        // throwing an error
                        throw new Error("Wrong Credentials!");
                    }
                } else {
                    // closing connection
                    client.close();
                    // throwing an error
                    throw new Error("Account doesn't exists!");
                }
                // closing connection
                client.close();
                // if authorization successed
                // we encode some data to the JSON WEB TOKEN
                return { 
                    // editing the JSON Web Token payload 
                    name: `${user._id.toHexString()}|${user.username}`, 
                    email: user.email
                }
            }
        })
    ]
}));