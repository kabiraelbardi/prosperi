import { useSimulator } from "@/context/Simulator";
import { useTranslation } from "@/context/Translation";
import { Box, Flex, Image, Text, VStack } from "@chakra-ui/react";

const goal = 100000;

function PerformanceItem2() {

    // accessing translation data
    const { t, direction } = useTranslation();

    // get state from context
    const { portfolioValue } = useSimulator();

    return (
        <Box minW="full" height="230px"
            sx={{
                position: "relative",
                backgroundColor: "#fff",
                padding: "25px 15px 25px 15px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "5"
            }}
        >
            <Image src="circle.svg" />
            <Box sx={{ position: "absolute", top: "80px", textAlign:"center"}}
                right={direction=='rtl'? "88px": "none"}
                left={direction=='ltr'? "88px": "none"}
            >
                <Text fontSize="sm" color="gray" fontWeight="400" width="100px">
                    {t['portfolio_value']}
                </Text> 
                <Text fontSize="md" fontWeight="700">
                    ${portfolioValue.toFixed(2)}
                </Text> 
            </Box>
            <Flex direction="column" gap={5}>
                <VStack alignItems="left" spacing={0}>
                    <Text fontSize="sm" color="gray">
                        {t['goal']}
                    </Text> 
                    <Text fontSize="md" fontWeight="700">$100,000</Text> 
                </VStack>
                <VStack alignItems="left" spacing={0}>
                    <Text fontSize="sm" color="gray">
                        {t['left_to_invest']}
                    </Text> 
                    <Text fontSize="md" fontWeight="700">${(goal-portfolioValue).toFixed(2)}</Text> 
                </VStack>
            </Flex>
            
        </Box>
    );
}

export default PerformanceItem2;