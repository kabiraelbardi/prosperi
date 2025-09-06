import { useQuestionnaire } from "@/context/Questionnaire";
import { useTranslation } from "@/context/Translation";
import { Flex, Progress, Text, Image, HStack, Button, Icon, Divider } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { AiFillCheckCircle } from "react-icons/ai";


function CraftingLearningExperience(props) {

    const [isDone, setIsDone] = useState([false, false, false]); 
    const [step, setStep] = useState(0);
    const [isStop, setIsStop] = useState(false); 
    const [percentage, setPercentage] = useState([0, 0, 0]);
    // accessing the questionnaire context
    const { data, setData } = useQuestionnaire();
    const router = useRouter();
    const { t } = useTranslation();
    // questions list
    const questions = useMemo(() => {
        if(t) {
            return [
                {
                    name: t['goals'],
                    waiting: t['aligning_goals'],
                    question: t['inclined_start'],
                },
                {
                    name: t['skills'],
                    waiting: t['setting_skills'],
                    question: t['familiar_market'],
                },
                {
                    name: t['content'],
                    waiting: t['picking_content'],
                    question: t['learn_passive'],
                }
            ]
        }
    }, [t]);

    useEffect(() => {
        let interval;
        interval = setInterval(() => { 
            if(percentage[step] <= 100) {
                if (percentage[step] == 100) {
                    // incrementing the current step percentage
                    const step_perc = [...percentage];
                    step_perc[step+1] = step_perc[step+1] + 1;
                    setPercentage(step_perc);
                    setStep(p => p+1);
                }
                else if(percentage[step] == 50) {
                    setIsStop(true);
                } 
                else {
                    // incrementing the current step percentage
                    const step_perc = [...percentage];
                    step_perc[step] = step_perc[step] + 1;
                    setPercentage(step_perc);
                    setIsStop(false);
                }
            }
        }, 50);
        
        //Clearing the interval
        return () => { clearInterval(interval); }

    }, [percentage]);

    

    /**
     * store users answers in the context
     * @param {boolean} response: "yes" or "no" 
     */
    function nextStep(response) {
        // storing data (users answers) in the context
        data[questions[step].question] = response;
        // incrementing the current step percentage
        // so the counter will continue rolling
        const step_perc = [...percentage];
        step_perc[step] = step_perc[step] + 1;
        setPercentage(step_perc);
    }

    function nextStepHandler() {
        props.nextStepHandler();
    }


    return (
        <Flex 
            backgroundColor="#FFF"
            direction="column" 
            gap="3"
            padding="40px"
            height="100vh"
        >
            <Text fontSize="28px" fontWeight="700">
                {t['crafting_le']} {t['learning']} ...
            </Text>
            <br />
            <br />
            {questions.map((e, k) => (
                step >= k &&
                <Flex
                    direction="column"
                    width="100%"
                    marginBottom="20px"
                    key={k}
                >
                    <Flex justifyContent="space-between">
                        <Text fontSize="xl" fontWeight="700">
                            {percentage[k]!=100? e.waiting: e.name}
                        </Text>
                        {percentage[k]!=100? <p>{percentage[k]}%</p>:<Icon as={AiFillCheckCircle} boxSize={8} color="#7ABF4C" />}
                    </Flex>
                    {percentage[k]!=100 && <Progress value={percentage[k]} borderRadius="8px" height="10px" marginTop="10px" colorScheme="telegram" />}
                    {(k != 2 && percentage[k]==100) && <Divider width="100%" height="8px" marginTop="10px" />}
                </Flex>
            ))}
            

            <Flex direction="column" alignItems="center">
                {isStop &&    
                <Flex
                    direction="column"
                    padding="20px"
                    gap={4}
                    alignItems="center"
                    backgroundColor="#F5F5F5"
                    border="1px solid #ddd"
                    borderRadius="8px"
                    bottom="120px"
                    position="fixed"
                    width="90%"
                >   
                    <Text fontSize="lg" color="gray" textAlign="center">{t['move_forward']}</Text>
                    <Text fontSize="xl" fontWeight="700" textAlign="center">{questions[step].question}</Text>
                    <HStack width="100%">
                        <Button onClick={() => nextStep("no")} size="lg" height="60px" width="full" backgroundColor="#e5e7eb" colorScheme="none" color="black">{t['no']}</Button>
                        <Button onClick={() => nextStep("yes")} size="lg" height="60px" width="full" backgroundColor="#e5e7eb" colorScheme="none" color="black">{t['yes']}</Button>
                    </HStack>
                </Flex>
                }

                {   
                    percentage[2] == 100? (
                        <Button
                            className="animate__animated animate__fadeIn"
                            position="fixed"
                            bottom="20px"
                            width="300px"
                            height="65px" 
                            backgroundColor="#2F4858" 
                            colorScheme="none"
                            onClick={nextStepHandler}
                        >
                            {t['continue']}
                        </Button>
                    ):( 
                        <Flex position="fixed" direction="column" bottom="20px">
                            <Image src="/rating-icon.svg" height="30px"/>
                            <Text fontSize="24px" fontWeight="700" textAlign="center">
                                1.4M+ {t['people']}
                            </Text>
                        </Flex>
                    )    
                }
            </Flex>
        </Flex>
    );
}

export default CraftingLearningExperience;