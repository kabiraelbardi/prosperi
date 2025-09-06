import { Flex, Text } from "@chakra-ui/react";
import AffiliateClickersList from "./AffiliateClickersList";
import AffiliateTable from "./AffiliateTable";

function AffiliatePage() {

    return (
        <Flex direction="column" gap="3">
            <Text fontSize="xl" fontWeight="700">Prosperi affiliate link</Text>
            <Text fontSize="sm" fontWeight="600" color="gray">Edit the broker affiliate link</Text>
            <br />
                {/* <AffiliateForm /> */}
                <AffiliateTable />
            <br />
            <br />
            <AffiliateClickersList />
        </Flex>
    );
}

export default AffiliatePage;