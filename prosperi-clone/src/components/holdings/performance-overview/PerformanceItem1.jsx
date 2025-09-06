import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import { useTranslation } from "@/context/Translation";
import { useUserProgress } from "@/context/UserProgress";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
import { useSession } from "next-auth/react";
const goal = 5000;

function PerformanceItem1() {

    // accessing translation data
    const { t, direction } = useTranslation();

    // getting session data
    const { data: session, status } = useSession();
    const { totalInvestedToday } = useUserProgress();


    if(status != "authenticated") return <TwoCircularBars/>

    return (
        <Flex position="relative" minW="full" direction="column" gap={4} sx={{
            background: "linear-gradient(90deg, rgba(47,72,88,1) 0%, rgba(35,54,66,1) 62%, rgba(1,7,11,1) 100%)",
            padding: "15px 15px 15px 15px",
            borderRadius: "8px"
        }}>
            {/* line 1 */}
            <Flex justifyContent="space-between">
                <Box variant='solid' backgroundColor="orange" padding="5px 10px" borderRadius="5px">
                    <Text fontSize="sm" color="white" fontWeight="600">{t['daily_goal']}</Text> 
                </Box>
                <Text fontSize="lg" color="white" fontWeight="400">{t['day']} 1</Text> 
            </Flex>
            {/* line 2 */}
            <Text fontSize="lg" color="white" fontWeight="600">{session.user.name.split('|')[1]}'s {t['daily_challenge']}</Text>
            {/* line 3 */}
            <Box position="relative" margin="0px 15px 15px 0px" >
                <Text sx={{
                        border: "1px solid white",
                        background: `linear-gradient(90deg, #F5B51B ${ totalInvestedToday>5000? 100: (totalInvestedToday/50)}%, #FFF8EC 0%)`,
                        padding: "0px",
                        borderRadius: "5px",
                        textAlign: "center"
                    }} 
                    fontSize="lg" 
                    color="#2F4858" 
                    fontWeight="400"
                >
                    ${totalInvestedToday.toFixed(2)}/ ${goal.toFixed(2)}
                </Text>
                <Image sx={{
                        top: "-3",
                        right: "-5",
                        position: "absolute"
                    }} 
                    src="/fire_icon.svg" 
                    width="48px" 
                    height="48px" 
                />
            </Box>
            {/* line 4 */}
            <Box>
                {(totalInvestedToday>=5000) ? 
                    <Text fontSize="md" color="white" width="250px">{t['amazing']}</Text> : 
                    <Text fontSize="md" color="white">
                        {t['just']} <u style={{textDecoration: "underline 3px solid orange"}}> {t['invest']} ${(5000 - totalInvestedToday).toFixed(2)} </u> <br/>{t['tmst']}
                    </Text>
                }
                
                
                <Image sx={{
                        bottom: "0",
                        position: "absolute"
                    }}
                    left={direction=='rtl'? 10: "none"}
                    right={direction=='ltr'? 10: "none"}
                    position="absolute" 
                    src={totalInvestedToday>=5000? "/cosmo_with_fire.svg": "/cosmo_with_fire_before.svg"}
                    width="100px"
                />
            </Box>
        </Flex>
    );
}

export default PerformanceItem1;