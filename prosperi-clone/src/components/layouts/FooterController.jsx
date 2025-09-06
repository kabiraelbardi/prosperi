import { useRouter } from "next/router";
import Footer from "./Footer";

function FooterController() {

    var pathname = useRouter().pathname;
    // getting the current path name
    const currentPathName = pathname;
    
    // rendering the right Footer for the current route
    if(currentPathName == "/courses") return <Footer />
    else if(currentPathName == "/digests") return <Footer />
    else if(currentPathName == "/simulator") return <Footer />
    else if(currentPathName == "/chat") return <Footer />
    else if(currentPathName == "/profile") return <Footer />
    else if(currentPathName == "/profile/settings") return <Footer />
    else return <></>
}

export default FooterController;