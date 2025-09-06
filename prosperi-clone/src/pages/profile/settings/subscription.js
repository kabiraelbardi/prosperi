import SubscriptionCard from "@/components/profile/SubcriptionCard";
import { useTranslation } from "@/context/Translation";
import { Flex, Text } from "@chakra-ui/react";

function Subscription() {

    const {t} = useTranslation();

    return (
        <Flex
            direction="column"
            gap={3}
            padding="20px"
        >
            <Text fontSize="xl" fontWeight={600}>{t['my_plans']}</Text>
            <SubscriptionCard/>
            <SubscriptionCard/>
        </Flex>
    );
}

export default Subscription;