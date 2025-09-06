import { getSession } from "next-auth/react";

export async function routeProtection(request) {
    
    const session = await getSession({req: request});

    // protecting the route only for active sessions
    if(!session) {
        // return false = "UNAUTHORIZED"
        return false;
    }

    // authorized ta access route
    return true;
}