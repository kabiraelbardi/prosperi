import { Box, Container } from "@chakra-ui/react";
import HeaderController from "./HeaderController";
import FooterController from "./FooterController";
import WelcomeBackPopup from "../shared/WelcomeBackPopup";
import { useUserProgress } from "@/context/UserProgress";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import styles from "../../styles/MobileLayout.module.css"
import { useTranslation } from "@/context/Translation";
import { colors } from "@/utils/theme";


function MobileLayout(props) {
    
    const { isRewardCollected, updateNextReward } = useUserProgress();
    const router = useRouter();
    const [isGrayBg, setIsGrayBg] = useState(false);
    // translation hook
    const { direction } = useTranslation();

    useEffect(() => {
        if(router.asPath) {
            if(router.asPath.includes("/simulator") || router.asPath.includes("/digests") || router.asPath.includes("/profile")) {
                setIsGrayBg(true);
            }
        }
    }, [router.asPath]);


    // marking reward as collected
    function collectHandler() {
        updateNextReward();
    }
    
    return (
        <Container 
            position="relative"
            maxW="lg"
            padding="0px"
            backgroundColor={isGrayBg? colors.light: "#FFF"}
            minH={window.innerHeight}
            className={direction=="rtl"? styles.generalLayout: ""}
        >
            <HeaderController/>
            <div style={{ filter: !isRewardCollected && "blur(5px)" }}>
                {props.children}
            </div>
            <FooterController/>
            {/* Welcome back - Collect $1000 Daily reward */}
            <WelcomeBackPopup 
                show={!isRewardCollected}
                collectHandler={collectHandler} 
            />
        </Container>
    );
}

export default MobileLayout;