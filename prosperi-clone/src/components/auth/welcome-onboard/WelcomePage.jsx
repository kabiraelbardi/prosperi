import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { Button, Flex, Image, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";

function WelcomePage() {

    const { t } = useTranslation();
    const router = useRouter();
    
    return (
        <Flex
            direction="column"
            backgroundColor="#FFF"
            padding="30px 20px"
            justifyContent="center"
            alignItems="center"
            gap="20px"
        >
            <Text fontSize="lg" fontWeight="400" color="#2F4858" textAlign="start">
                {t ['welcome_to']}<b> Investor Academy</b>
            </Text>
            <Text fontSize="2xl" fontWeight="700">
                {t['you_investment_journey']} <br/> {t['starts_here']}
            </Text>
            <Flex justifyContent="center">
                <Image 
                    src="/stopage2.webp"
                    height="300px"
                />
            </Flex>
            <Button
                position="fixed"
                bottom="20px"
                height="50px"
                width="300px" 
                fontSize="18px" 
                colorScheme="none" 
                backgroundColor="#2F4858"
                onClick={() => router.push("/auth/signin")}
            >
                {t['get_started']}
            </Button>
        </Flex>
    );
}

export default WelcomePage;