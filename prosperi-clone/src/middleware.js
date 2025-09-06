import { withAuth } from "next-auth/middleware";

export default withAuth(
    // `withAuth` augments your `Request` with the user's token.
    function middleware(req) {
      // in case you wanna do some computation
    },
    {
        callbacks: {
            authorized: ({ token }) =>  {
                // if token is defined
                if(token) return true;
            }
        }
    }
);

export const config = { matcher: ["/chat:path*", "/simulator/:path*", "/courses/:path*", "/digests", "/profile/:path*"] }