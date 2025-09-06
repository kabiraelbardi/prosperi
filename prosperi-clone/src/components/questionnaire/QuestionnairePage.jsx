import { Container, Flex, Progress, Icon, Text, HStack, Box, Image, Button, Heading } from "@chakra-ui/react";
import { useCallback, useMemo, useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import styles from "./QuestionnairePage.module.css";
import { questionnaireData } from "@/utils/data/quiz/questionnaire";
import QEnding from "./QEnding";
import { sleep } from "@/utils/utilFunctions";


function Content({data, isClicked, nextStepHandler}) {

    return (
        <>
        {(data.isStoppage)? (
            <Flex 
                direction="column" 
                gap={8}
                alignItems="center"
                paddingTop="40px"
            >
                {data.stoppageContent.imageBeforeText? (<>
                    <Image src={data.stoppageContent.image} width="170px" />
                    <Box>
                        <Text fontWeight="600" fontSize="2xl">
                            {data.stoppageContent.text.split(". ")[0]}
                        </Text>
                        <br />
                        <Text fontWeight="400" fontSize="lg">
                            {data.stoppageContent.text.split(". ")[1]}
                        </Text>
                    </Box>
                </>):(<>
                    <Box>
                        <Heading fontSize="3xl" fontWeight="600">
                            {data.stoppageContent.text}
                        </Heading>
                    </Box>
                    <Image src={data.stoppageContent.image} width="320px" />
                </>)}
                
                <Button 
                    size="lg" 
                    minW="full" 
                    backgroundColor="#0084ff" 
                    colorScheme='none' 
                    marginTop="20px" 
                    marginBottom="50px" 
                    height="60px"
                    onClick={() => nextStepHandler()}
                >
                    <Text color="#fff" fontSize="2xl" fontWeight="600">Continue</Text>
                </Button>
            </Flex>
        ):(
            <Flex marginTop="25px" direction={"column"}>
                <Text fontWeight={600} fontSize="28px" marginBottom="50px">{data.question}</Text>
                <Flex direction="column" gap="5" >
                    {data.possibleAnswers.map((e, k) => (
                            <Text sx={{
                                    border: isClicked[k] && "1px solid green",
                                    backgroundColor: isClicked[k]? "lightgreen":"#d6ebff", 
                                    borderRadius: "10px", 
                                    cursor: "pointer", 
                                    padding: "10px 20px 10px 20px",
                                    fontWeight: "500",
                                    fontSize: "xl"
                                }}
                                key={k}
                                onClick={() => nextStepHandler(data.question, e, k)}
                            >
                                {e}
                            </Text>
                        ))
                    }            
                </Flex>
            </Flex>
        )}
        </>
    )
}

function QuestionnairePage() {
    // array of the clicked elements    
    const [isClicked, setIsClicked] = useState(Array(6).fill(false));
    // controlling the next step
    const [step, setStep] = useState(0);
    // controlling the state of the css
    const [trigger, setTrigger] = useState(false);
    // controlling the state of the progress bars
    const [progress, setProgress] = useState(0);
    const [progress2, setProgress2] = useState(0);
    // force update for the css to get activated
    const [, updateState] = useState();
    const forceUpdate = useCallback(() => updateState({}), []);
    // data of the questionnaire
    const data = useMemo(() => questionnaireData);
    // collecting usersAnswers
    const [userAnswers, setUserAnswers] = useState({});
    
    // go to the next step
    // it's receives from the child component: 
    // - the user answer
    // - the index of the answer
    // - the question that was asked
    async function nextStepHandler(question, answer, k) {
        // controls the steps lenght
        // not more than the data length
        if(step < data.length) {
            // testing if element and the index are received
            if(answer != undefined && k != undefined) {
                // pushing key value pair (one object)
                // key="question" & value="answer"
                setUserAnswers(p => {
                    const obj = p;
                    obj[question] = answer;
                    return obj;
                })
                // define the clicked element in the list
                setIsClicked(p => {
                    p[k] = true;
                    return p;
                });
                // controlling the first and the second progress bars
                if(progress < 100) {
                    setProgress(p => p + 20);
                } else {
                    setProgress2(p => p + 10);
                }
                // forcing update for the css element of
                // the selected response
                forceUpdate();
                // activate the css on the element
                setTrigger(true);
                await sleep(500);
                // desactivate the css on the element
                setTrigger(false);
                // moving the steps
                setStep(p => p+1);
                // remove the clicked indice on the response
                // on the list of answer options
                setIsClicked(p => {
                    const tab = p;
                    tab[k] = false;
                    return tab;
                });
            } 
            // moving steps even if element and the index are not received
            else {
                setStep(p => p+1);
            }
        }
    }

    // back to previous state
    function backToPreviousState() {
        // control the first progress bar
        if(progress > 0 && progress2 == 0) {
            setStep(p => p - 1);
            setProgress(p => p - 20);
        } 
        // control the second progress bar
        else {
            setStep(p => p - 1);
            setProgress2(p => p - 10);
        }
    }

    return (
        <>
        {(data.length > step) ?
            <Container marginTop="20px" height="90vh">
                <Flex direction="row" gap={3} justifyContent="space-between" marginBottom="5px">
                    <Progress size='sm' value={progress} backgroundColor="#c8ced7" borderRadius="8px" width="200px" />
                    <Progress size='sm' value={progress2} backgroundColor="#c8ced7" borderRadius="8px" width="300px"/>
                </Flex>
                <Flex direction="row" gap={3} justifyContent="space-between">
                    <Text fontWeight={600} fontSize={14} color="#1884ff">ABOUT YOU</Text>
                    <Text fontWeight={600} fontSize={14} color="#1884ff">PERSONALIZATION</Text>
                    <Text fontWeight={600} fontSize={14} color="gray.400">{step+1}/20</Text>
                </Flex>
                <br />
                <HStack>
                    { (step>0) && 
                        <Flex onClick={backToPreviousState} gap={3} alignItems="center" cursor="pointer">
                            <Icon as={IoIosArrowBack} boxSize={5} /> 
                            <Text fontWeight={600} fontSize="lg">Back</Text>
                        </Flex>
                    }
                </HStack>
                <Box className={trigger? styles.animate: ""}>
                    <Content 
                        data={data[step]} 
                        isClicked={isClicked} 
                        nextStepHandler={nextStepHandler}
                    />
                </Box>
            </Container> : <QEnding answers={userAnswers} />
        }
        </>
    );
}

export default QuestionnairePage;