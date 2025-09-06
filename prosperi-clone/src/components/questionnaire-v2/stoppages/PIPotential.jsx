import { useTranslation } from "@/context/Translation";
import { Button, Flex, Image, Text, VStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { CircularProgressbar as CP, CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import PIPotentialChart from "../animated-charts/PIPotentialChart";


var counter = 0;

// Pasive income potential stopage
function PIPotential(props) {

    const { gender } = props;
    const [percentage, setPercentage] = useState(10);
    //translation
    const { t } = useTranslation();

    useEffect(() => {
        let interval;
        if(percentage != 85) {
            interval = setInterval(() => { 
                setPercentage(p => p + 5);
                counter++;
            }, 200);
        }
        //Clearing the interval
        return () => { clearInterval(interval); }
    }, [percentage]);

    function nextStepHandler() {
        props.nextStepHandler();
    }

    return (
        <Flex 
            backgroundColor="#FFF"
            direction="column" 
            gap="3"
            justifyContent="center"
            alignItems="center"
            padding="20px"
        >
            <Text fontSize="xl" fontWeight="600" textAlign="center">
                {t['summary']}<br/> <b style={{color: "#2F4858"}}>{t['passive_income']}</b>  {t['potential']}
            </Text>

            <Flex
                direction="column"
                border="1px solid #ddd"
                borderRadius="8px"
                gap={5}
                padding="15px 20px"
                minW="70%"
            >
                <Flex
                    justifyContent="space-between"
                    alignItems="center"
                >
                    <Text fontSize="sm" fontWeight="600" color="gray">
                        {t['readiness_score']}
                    </Text>
                    {percentage==85 && 
                    <Text fontSize="sm" fontWeight="400" color="white" backgroundColor="#2F4858" borderRadius="4px" padding="2px 5px">
                        {t['res_perfect']} 🤩
                    </Text>}
                </Flex>
                <Flex
                    justifyContent="space-between"
                    alignItems="center"
                    padding="0px 10px"
                >
                    <div style={{ width: 130, height: 130 }}>
                        <CircularProgressbarWithChildren 
                            strokeWidth={10}
                            value={percentage} 
                            styles={ buildStyles({ 
                                pathColor: "#7ABF4C", 
                                textColor: "#000", 
                                fontWeight: "600",
                                pathTransitionDuration: 0.15 
                                }) } 
                        >
                            <VStack spacing={-2}>
                                <Text fontSize="x-large" fontWeight="800">{percentage}</Text>
                                <Text fontSize="x-small">{t['required']} - 75</Text>
                            </VStack>
                        </CircularProgressbarWithChildren>
                    </div>
                    {<Image src={`/assets/age-picker/${gender}/36-45.png`} height="150px" /> }
                </Flex>

                {percentage==85?
                    <Flex className="animate__animated animate__fadeIn">
                        <PIPotentialChart />
                    </Flex>
                    :
                    <Flex height="300px">
                    </Flex>
                }
            </Flex>
            
            <Flex
                padding="10px 20px" 
                backgroundColor="#EEEEFF"
                gap={5}
                borderRadius="5px"
            >
                <Image src="/assets/icons/thumb-up.png" height="32px" />
                <Flex
                    direction="column"
                    gap={2}
                >
                    <Text fontSize="sm" fontWeight="600">
                        {t['issi']}
                    </Text>
                    <Text fontSize="x-small">
                        {t['over_past']}
                    </Text>
                </Flex>
            </Flex>
            
            {/* Next step Button */}
            <Button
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

export default PIPotential;