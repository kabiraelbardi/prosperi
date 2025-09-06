import { Box } from "@chakra-ui/react";
import PerformanceOverview from "./performance-overview/PerformanceOverview";
import Holdings from "./your-holdings/Holdings";

function SimulatorPage() {
    return (
        <Box paddingBottom="30px">
            <PerformanceOverview />
            <Holdings />
        </Box>
    );
}

export default SimulatorPage;