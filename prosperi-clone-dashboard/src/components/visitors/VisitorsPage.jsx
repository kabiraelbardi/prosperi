import { Flex } from "@chakra-ui/react";
import SocialMediaCards from "./SocialMediaCards";
import VisitorsTable from "./VistorsTable";
import { useVisitors } from "@/context/VisitorsContext";
import StatCardSkelton from "../shared/skeltons/StatCardSkelton";
import GridSkelton from "../shared/skeltons/GridSkelton";


function VisitorsPage() {

    const { isLoading, data, isError, error } = useVisitors();

    if(isLoading) return (
        <>
            <StatCardSkelton size={6} />
            <GridSkelton />
        </>
    );

    function prepareData(data) {
        let DATA = [];
        for(const [key, value] of Object.entries(data)) {
            for(let i=0; i<data[key].length; i++) {
                DATA.push(data[key][i]);
            }
        }
        return DATA;
    }

    return (
        <Flex
            direction="column"
            gap={8}
            marginBottom="50px"
        >
            <SocialMediaCards data={data.data} />
            <VisitorsTable data={prepareData(data.data)} />
        </Flex>
        
    );
}

export default VisitorsPage;