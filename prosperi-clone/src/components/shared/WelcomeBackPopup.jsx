import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { cardDesign } from "@/utils/sharedCss";
import { Box, Button, Container, Flex, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";


function WelcomeBackPopup(props) {

    const [isLoading, setIsLoading] = useState(false);
    const {t} = useTranslation();

    function collectHandler() {
        setIsLoading(true);
        props.collectHandler();
    }

    return (    
        props.show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="20px"
            display="flex"
            maxW="lg"
            flexDirection="column"
            position="fixed"
            zIndex="10000"
            bottom="0px"
            backgroundColor="#FFF"
            borderRadius="10px 10px 0px 0px"
            border="1px solid #ddd"
        >
            <Flex justifyContent="space-between" alignItems="center">
                <VStack alignItems="start" spacing={0}>
                    <Text fontSize="22px" fontWeight="700">{t['welcome_back']}!</Text>
                    <Text fontSize="md" >
                        {t['daily_rewards']}
                    </Text>
                </VStack>
                <Box display="flex" justifyContent="space-between" alignItems="center" backgroundColor="#fff5e5" padding="0px 10px" borderRadius="10px" gap={1}>
                    <Image src="/cash_icon.svg" width="24px"/>
                    <Text fontSize="xl" fontWeight="600" color="#ff9977">1,000</Text>
                </Box>
            </Flex>
            <CustomBr space={40}/>
            <Box sx={cardDesign} backgroundColor="#FFF" position="relative">
                <CustomBr space={8}/>
                <Box backgroundColor="#2F4858" padding="2px 10px" borderRadius="5px" width="auto" position="absolute" top="-3">
                    <Text fontSize="sm" fontWeight="600" color="white">{t['task_today']}</Text>
                </Box>
                
                <Text fontSize="lg" fontWeight="600">{t['nail_it_today']}</Text>
                <Text fontSize="md" color="gray">
                    {t['invest_simulator']}
                </Text>
            </Box>
            
            <CustomBr space={25}/>
            <Button 
                backgroundColor="#2F4858" 
                colorScheme="none" 
                size={"lg"} 
                width="full" 
                fontSize="md"
                isLoading={isLoading}
                onClick={collectHandler}
            >
                {t['collect']} <Image src="/cash_icon.svg" width="24px" margin="0px 10px"/> 1,000
            </Button>
        </Container>
    );
}

export default WelcomeBackPopup;