import { cardDesign } from "@/utils/sharedCss";
import { Box, Button, Container, Flex, Icon, Image, Link, Text, VStack } from "@chakra-ui/react";
import { RxCross2 } from "react-icons/rx";
import NextLink from 'next/link';
import { useState, useEffect, useMemo } from "react";
import { getBrokerAffiliateLink, getBrokerAffiliateLinkByCountryCode } from "@/services/BrokersService";
import { addUserBrokerLinkClicked } from "@/services/BrokerClickService";
import { useSession } from "next-auth/react";
import { useTranslation } from "@/context/Translation";
import { getVisitorLocationData } from "@/services/VisitorService";

function BrokerTutorialPage() {

    const [link, setLink] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const  { t } = useTranslation();
    // getting session data
    const { data: session, status } = useSession();

    const stepsToOpenAccount = useMemo(() => {
        if(t) {
            return [
                {
                    title: t['open_account'],
                    description: t['click_open_bellow']
                },
                {
                    title: t['verify_account'],
                    description: t['verif_needed']
                },
                {
                    title: t['fund_account'],
                    description: t['recommend_starting'],
                },
                {
                    title: t['make_first_trade'],
                    description: t['choose_asset'],
                },
            ]
        }
    }, [t]);


    useEffect(() => {
        setIsLoading(true);
        // fetching the appropriate affiliate link
        // using the logedin user country code
        // Step 1: get user country current country code
        getVisitorLocationData()
        .then(res => {
            getBrokerAffiliateLinkByCountryCode(res.country_code)
            .then(data => {
                // if a broker link is found for given country
                if(data.found) {
                    setLink(data.data.affiliate_link);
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
    }, []);


    function brokerClickedHandler() {
        // getting user_id from session
        const user_id = session.user.name.split('|')[0];
        addUserBrokerLinkClicked(user_id)
        .then(res => console.log(res))
        .catch(err => console.log(err));
    }

    if(status != "authenticated") return <TwoCircularBars />

    return (
        <Container padding="0px" display="flex" flexDirection="column">
            {/* Quit page */}
            <Flex justifyContent="left" direction="column" padding="20px" backgroundColor="#24234c">
                {/* Exit Icon */}
                <Link as={NextLink} href="/profile">
                    <Icon as={RxCross2} boxSize={8} color="#FFF" />
                </Link>
                
                <br />
                <Flex gap={8}>
                    <VStack alignItems="flex-start">
                        <Text color="white" fontSize="xl" fontWeight="600">{t['open_ivest_account']}</Text>
                        <Text color="white">{t['great_youcan_try']}</Text>
                    </VStack>
                    <Image src="/completed_checklist.svg" />
                </Flex>
            </Flex>
            {/* Steps */}
            <Flex padding="20px" direction="column" position="relative">
                {/* dashed line */}
                {/* <div style={{
                    zIndex: "0",
                    border: "1px dashed rgb(196, 199, 204)",
                    position: "absolute",
                    marginLeft: "11px",
                    top: "15%",
                    height: "70%",
                }}></div> */}
                {/* List of instructions */}
                {stepsToOpenAccount.map((e, k) => (
                    <Flex key={k} gap={5} alignItems="center">
                        <Box sx={{
                            zIndex: "2",
                            color: "white",
                            fontWeight: "600",
                            fontSize: "12px",
                            backgroundColor: "#F5B51B",
                            borderRadius: "50px",
                            width: "24px",
                            height: "24px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent:"center"
                        }}>
                            {k+1}
                        </Box>
                        <Box flex={1} sx={cardDesign} marginBottom="10px">
                            <Text fontSize="lg" fontWeight="600">{e.title}</Text>
                            <Text color="gray">{e.description}</Text>
                        </Box>
                    </Flex>
                ))}
            </Flex>
            {/* Terms of service */}
            <Flex>
                <p style={{
                    fontSize: "12px",
                    padding: "0px 20px",
                    color: "gray"
                }}>
                    {t['inclusion_of_infos']} <br />
                    {t['learn_more_liability']} <br /> <a style={{color: "#2F4858"}} href="#" target="_blank"> {t['terms_conditions']}</a>.
                </p>
            </Flex>
            {/* Button */}
            <Button
                margin="20px "
                minW="auto"
                position="sticky"
                zIndex="1000"
                bottom="5"
                top="0"
                color="white"
                backgroundColor="#2F4858"
                colorScheme="none"
                height="3rem"
                filter="drop-shadow(16px 16px 20px )"
                isLoading={isLoading}
            >
                <Link as={NextLink} href={link? link: "#"} target="_blank" _hover={{textStyle: "none"}} onClick={brokerClickedHandler}>
                    {t['open_account']}
                </Link>
            </Button>
        </Container>
    );
}

export default BrokerTutorialPage;