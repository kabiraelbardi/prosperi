import { useRouter } from "next/router";
import NavBar from "./NavBar";
import { Container } from "@chakra-ui/react";

function AppLayout({children}) {

    const router = useRouter();

    return (
        <>
            { !router.asPath.includes("/login") && <NavBar />}
            <Container minW="90%" marginTop="50px">
                {children}
            </Container>
            
        </>
        
    );
}

export default AppLayout;