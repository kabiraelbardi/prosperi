import UsersTable from "./UsersTable";
import { Flex } from "@chakra-ui/react";
import DashboardCards from "./DashboardCards";

function DashboardPage() {

    return (
        <Flex direction="column" gap={10}>
            <DashboardCards/>
            <UsersTable />
        </Flex>
    );
}

export default DashboardPage;