import ConfidentInvestor from "@/components/shared/icons/ConfidentIvestor";
import { useTranslation } from "@/context/Translation";
import { YEAR_MONTHS } from "@/utils/statics";
import { Button, Flex, Image, Text, border } from "@chakra-ui/react";
import { useMemo } from "react";
import PILearningPlaneChart from "../animated-charts/PILearningPlaneChart";



function PILearningPlane(props) {

    const date = new Date();
    const { t } = useTranslation();

    function nextStepHandler() {
        props.nextStepHandler();
    }

    const ListOfMonths = useMemo(()=> {
        
        let month = date.getMonth() + 1;

        if(month+2 > 12) {
            month = YEAR_MONTHS[((month+2)-12)-1];
        } else {
            month = YEAR_MONTHS[(month+2)-1];
        }
        
        const year = date.getFullYear();

        return [t[YEAR_MONTHS[date.getMonth()-1]], t[YEAR_MONTHS[date.getMonth()]], t[YEAR_MONTHS[date.getMonth()+1]], t[month]];
    }, []);

    return (
        <Flex 
            backgroundColor="#FFF"
            direction="column" 
            gap="3"
            justifyContent="center"
            alignItems="center"
            marginTop="20px"
        >
            <Text fontSize="26px" fontWeight="700" textAlign="center" width="80%">
                {t['passive_income_lp']}
            </Text>
            <Text fontSize="md" fontWeight="600" textAlign="center" width="80%">
                {t['boya']}
            </Text>
            <Text fontSize="xl" fontWeight="700" textAlign="center" marginTop="20px" textDecoration="underline">
                {t['confident_investor']}  {ListOfMonths[3]} {date.getFullYear()}
            </Text>
            <br />
            <div style={{ width: "100vw", height: "32vh" }}>
                <PILearningPlaneChart months={ListOfMonths} />
            </div>
            
            <Button
                position="fixed"
                bottom="20px"
                width="300px"
                height="60px" 
                backgroundColor="#2F4858" 
                colorScheme="none"
                onClick={nextStepHandler}
            >
                {t['continue']}
            </Button>
        </Flex>
    );
}

export default PILearningPlane;