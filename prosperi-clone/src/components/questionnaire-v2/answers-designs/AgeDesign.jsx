import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { Box, Button, Flex, Grid, Icon, Image, Text, VStack } from "@chakra-ui/react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const ageChoices = [
    "18-25",
    "26-35",
    "36-45",
    "46+"
]

function AgeDesign(props) {

    // translation
    const { t } = useTranslation();

    const { gender } = props;

    function ageClickHandler(age) {
        localStorage.setItem('visitor-age', age);
        props.nextStep();
    }

    return (
        <Flex 
            className="animate__animated animate__fadeIn"
            backgroundColor="#FFF"
            direction="column" 
            gap="5"
            justifyContent="center"
            alignItems="center"
            marginTop="20px"
        >
            <Text fontSize="2xl" fontWeight="700" width="80%" textAlign="center">
                {t['pipatya']}
            </Text>
            <Grid 
                templateColumns='repeat(2, 1fr)' 
                rowGap={30}
                columnGap={50}
                padding="0px 20px"
                marginBottom="40px"
            >
                {ageChoices.map((e, k) => (
                    <VStack
                        position="relative"
                    >
                        <Image src={`/assets/age-picker/${gender}/${e}.png`} width="132px" />
                        <Button
                            width="100%"
                            height="50px"
                            color="white"
                            backgroundColor="#2F4858" 
                            colorScheme="none"
                            position="absolute"
                            bottom="0px"
                            onClick={() => ageClickHandler(e)}
                        >
                            {e}
                            <Icon as={MdOutlineKeyboardArrowRight} boxSize={8} />
                        </Button>
                </VStack>
                ))}
            </Grid>
            <br />
            {/* Footer */}
            <Box
                marginBottom="30px"
            >
                <p style={{
                    fontSize:"12px",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray"
                }}>
                    {t['by_continuing']} <br />
                    <a href="#" target="_blank"><u>{t['terms_conditions']}</u> </a>
                    <a href="#" target="_blank"><u>{t['privacy_policy']}</u> </a>
                    <a href="#" target="_blank"><u>{t['subs_terms']}</u> </a>
                </p>
                <CustomBr/>
                <p style={{
                    fontSize:"12px",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray"
                }}>AI Investor LIMITED</p>
            </Box>
        </Flex>
    );
}

export default AgeDesign;