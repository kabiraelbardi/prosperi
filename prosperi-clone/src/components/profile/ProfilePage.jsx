import { cardDesign } from "@/utils/sharedCss";
import { Box, Button, Container, Flex, Grid, Image, Text, Progress } from "@chakra-ui/react";
import { BsChatSquareDots } from 'react-icons/bs';
import { FiLogOut } from 'react-icons/fi';
import SettingCard from "../shared/SettingCard";
import CustomBr from "../shared/CustomBr";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useUserProgress } from "@/context/UserProgress";
import TwoCircularBars from "../shared/loading/TwoCircularBars";
import { useTranslation } from "@/context/Translation";
import { useEffect } from "react";
import Head from "next/head";
import Script from "next/script";
import { useState } from "react";
import { getVisitorLocationData } from "@/services/VisitorService";
import { getBrokerAffiliateLinkByCountryCode } from "@/services/BrokersService";

function ProfilePage() {

    // accessing translation data
    const { t } = useTranslation();

    // Getting state current cash value
    const { availableCash, currentStreak } = useUserProgress();
    const router = useRouter();
    // getting session data
    const { data: session, status } = useSession();
    // state that controls if a user can see a broker suggestion or not
    const [isAllowedForBrokerSuggestion, setIsAllowedForBrokerSuggestion] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // open FAQ launcher on click
    function faqLauncherHandler() {
        window.FreshworksWidget('open');
    };

    // hide launcher on script load
    function hideWidget() {
        FreshworksWidget('hide', 'launcher');
    }

    // logout session
    async function logoutUserHandler() {
        await signOut({redirect: false});
        window.location.href = "/auth/signin";
    }

    // get broker link
    function getBrokerSugHandler() {
        router.replace("/profile/broker-tutorial");
    }

    // checking if the user is allowed to see the broker affiliate
    // link section 
    useEffect(() => {
        getVisitorLocationData()
        .then(res => {
            getBrokerAffiliateLinkByCountryCode(res.country_code)
            .then(data => {
                // if a broker link is found for given country
                if(data.found) {
                    setIsAllowedForBrokerSuggestion(true);
                    setIsLoading(false);
                }
            })
            .catch(err => {
                setIsLoading(false);
                throw new Error(err);
            });
        })
        .catch(err => {
            setIsLoading(false);
            console.error(err);
        });        
    }, [])


    if(status != "authenticated") return <TwoCircularBars />

    return (
        <>
            <Script>
                {`window.fwSettings = {
                    'widget_id':151000003024,
                };
                !function(){if("function"!=typeof window.FreshworksWidget){var n=function(){n.q.push(arguments)};n.q=[],window.FreshworksWidget=n}}() 
                `}
            </Script>
            <Script onLoad={hideWidget} src='https://widget.freshworks.com/widgets/151000003024.js'></Script>
        <Container paddingTop="30px"  backgroundColor="#f5f7f9" minH={window.innerHeight}>
            <Text fontSize="xl" fontWeight="600">{session.user.name.split('|')[1]}</Text>
            <Text fontSize="sm" fontWeight="400" color="gray">{session.user.email}</Text>
            <CustomBr/>
            <Grid templateColumns='repeat(2, 1fr)' gap={1}>
                <Flex justifyContent="center" gap={3} alignItems="center" sx={cardDesign}>
                    <Image src="/cash_icon.svg" height="40px" />
                    <Flex direction="column">
                    <Text fontSize="md" fontWeight="400" color="gray">{t['available_cash']}</Text>
                    <Text fontSize="md" fontWeight="500">${availableCash}</Text>
                    </Flex>
                </Flex>
                <Flex justifyContent="center" gap={3} alignItems="center" sx={cardDesign}>
                    <Image src="/fire_icon.svg" height="40px" />
                    <Flex direction="column">
                    <Text fontSize="md" fontWeight="400" color="gray">{t['day_streak']}</Text>
                    <Text fontSize="md" fontWeight="500">{currentStreak}</Text>
                    </Flex>
                </Flex>
            </Grid>
            <CustomBr/>
            {   isAllowedForBrokerSuggestion &&
                <Box sx={cardDesign}>
                    <Flex justifyContent="space-between">
                        <Flex direction="column">
                            <Text fontSize="lg" fontWeight="600">{t['open_investing_account']}</Text>
                            <Text fontSize="md" color="gray" width="200px">{t['congrats']}! <br/> {t['ggbs']}</Text>
                        </Flex>
                        <Image src="/open_account_completed.svg" />
                    </Flex>
                    <Grid templateColumns='repeat(3, 1fr)' gap={2} marginTop="15px">
                        <Progress colorScheme='whatsapp' size='sm' value={100} borderRadius="8px" />
                        <Progress colorScheme='whatsapp' size='sm' value={100} borderRadius="8px" />
                        <Progress colorScheme='whatsapp' size='sm' value={100} borderRadius="8px" />
                    </Grid>
                    <Button size="lg" width="100%" backgroundColor="#2F4858" colorScheme='none' marginTop="20px" onClick={getBrokerSugHandler}>
                        <Text color="#FFF" fontSize="md" fontWeight="600">{t['gbs']}</Text>
                    </Button>
                </Box>
            }
            <CustomBr/>
            <div onClick={faqLauncherHandler}>
                <SettingCard text={t['help']} icon={BsChatSquareDots} lastBorder firstBorderRadius ignoreClick/>
            </div>
            
            <CustomBr/>
            <Box cursor={"pointer"} onClick={logoutUserHandler}>
                <SettingCard text={t['logout']} icon={FiLogOut} color="red" hideRightIcon ignoreClick lastBorder firstBorderRadius/>
            </Box>
            

        </Container>
        </>
    );
}

export default ProfilePage;