import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { Box, Button, Flex, Icon, Image, Text, VStack } from "@chakra-ui/react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

function GenderDesign(props) {

    // translation
    const { t } = useTranslation();

    function femaleClickHandler() {
        localStorage.setItem('visitor-gender', 'female');
        props.nextStep('female');
    }

    function maleClickHandler() {
        localStorage.setItem('visitor-gender', 'male');
        props.nextStep('male');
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
            <VStack spacing="2">
                <Text fontSize="xl" fontWeight="700" width="80%" textAlign="center">
                    {t['uypip']}
                </Text>
                <Text fontSize="md" fontWeight="600" textAlign="center" color="gray">
                    {t['select_your_gender']}
                </Text>
            </VStack>
            <Flex
                gap={10}
                justifyContent="space-between"
            >
                <Box
                    position="relative"
                >
                    <Image src="/assets/gender-picker/male.png" width="132px" />
                    <Button
                        width="100%"
                        height="50px"
                        color="white"
                        backgroundColor="#2F4858" 
                        colorScheme="none"
                        position="absolute"
                        bottom="-5px"  
                        onClick={maleClickHandler}
                    >
                        {t['male']}
                        <Icon as={MdOutlineKeyboardArrowRight} boxSize={8} />
                    </Button>
                </Box>
                <Box
                    position="relative"
                >
                    <Image src="/assets/gender-picker/female.png" width="132px" />
                    <Button
                        width="100%"
                        height="50px"
                        color="white"
                        backgroundColor="#7ABF4C" 
                        colorScheme="none"
                        position="absolute"
                        bottom="-5px"
                        onClick={femaleClickHandler}
                    >
                        {t['female']}
                        <Icon as={MdOutlineKeyboardArrowRight} boxSize={8} />
                    </Button>
                </Box>
            </Flex>
            
            {/* Footer */}
            <Box
                position="fixed"
                bottom="20px"
            >
                <p style={{
                    fontSize:"12px",
                    fontWeight:"300",
                    textAlign:"center",
                    color:"gray"
                }}>
                    {t['by_clicking']} <br />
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

export default GenderDesign;