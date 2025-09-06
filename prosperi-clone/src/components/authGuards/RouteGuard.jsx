import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

function RouteGuard({children}) {
    
    const { status, data: session } = useSession();
    const [isAuthorized, setIsAuthorized] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if(status == "authenticated") {
            setIsAuthorized(true);
        } else {
            setIsAuthorized(false);
            router.replace({
                pathname: '/auth/signin'
            });
        }
    }, [])
    
    
    return (isAuthorized && children);
}

export default RouteGuard;