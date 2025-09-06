import { useRouter } from "next/router";

export function NavigationHook() {
    
    const router = useRouter();

    function navigateToURL(url) {
        router.push(url);
    }


    return { navigateToURL }

}