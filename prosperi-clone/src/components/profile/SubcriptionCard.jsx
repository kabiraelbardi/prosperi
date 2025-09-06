import { useTranslation } from "@/context/Translation";
import { Box, Button, Flex, Text } from "@chakra-ui/react";

function SubscriptionCard() {

    const {t} = useTranslation();
    
    return (
        <Flex backgroundColor="#FFF" direction="column">
            <Box
                width="full"
                border="1px solid #ddd"
                borderRadius="5px 5px 0px 0px"
                padding="15px 15px"
            >
                <Text fontSize={"lg"} fontWeight={600}>{t['upsell_market_news']}</Text>
            </Box>
            <Box
                display="flex"
                flexDirection="column"
                gap={8}
                width="full"
                border="1px solid #ddd"
                borderTop="none"
                borderRadius="0px 0px 5px 5px"
                padding="15px 15px"
            >
                <Flex justifyContent="space-between">
                    <Text fontSize={"sm"} color="gray">{t['billing_period']}</Text>
                    <Text fontSize={"sm"} fontWeight={600} color="gray">30-{t['days']}</Text>
                </Flex>
                <Flex justifyContent="space-between">
                    <Text fontSize={"sm"} color="gray">{t['next_payment_date']}</Text>
                    <Text fontSize={"sm"} fontWeight={600} color="gray">4/5/2023</Text>
                </Flex>
                <Flex justifyContent="space-between">
                    <Text fontSize={"sm"} color="gray">{t['subscription_price']}</Text>
                    <Text fontSize={"sm"} fontWeight={600} color="gray">$6.99</Text>
                </Flex>
                <Flex justifyContent="space-between">
                    <Text fontSize={"sm"} fontWeight={600} color="gray">{t['expires_on']} 4/5/2023</Text>
                </Flex>
                <Button
                    size={"md"}
                    colorScheme="none"
                    color="gray"
                    backgroundColor="#e5e7eb"
                >
                    {t['cancel_subscription']}
                </Button>
            </Box>
        </Flex>
    );
}

export default SubscriptionCard;