import { Button, Flex, Grid, HStack, Icon, Progress, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import SpecificQuestion from "./SpecificQuestion";
import LessonCompleted from "../LessonCompleted";
import { useRouter } from "next/router";
import QuitCourseDrawer from "../drawers/QuitCourseDrawer";
import ContinueCourseDrawer from "../drawers/ContinueCouseDrawer";
import { QUESTION_TYPES } from "@/utils/statics";
import { useTranslation } from "@/context/Translation";


function LaunchSpecificLesson({data}) {

    const router = useRouter();
    // controlling the next step
    const [step, setStep] = useState(0);
    // progress bar value
    const [progress, setProgress] = useState(0);
    // show Exit Leson Drawer
    const [togleExit, setTogleExit] = useState(false);
    // show Continue Next Question Drawer
    const [togleContinue, setTogleContinue] = useState(false);
    // disable and enable check button after choosing an answer
    const [isDisabledBtn, setIsDisabledBtn] = useState(true);
    // store the answerText of the user after he choose a single media
    // or a sinlge text (state used in the two types "SINGLE_MEDIA", "SINGLE_TEXT")
    const [singleAnswer, setSingleAnswer] = useState("");
    // tracking the wrong answers during the lesson
    // to reshow them at the end
    const [wrongAnswers, setWrongAnswers] = useState([]);
    // is a correct answer
    const [isCorrect, setIsCorrect] = useState(false);
    // the correct solution
    const [solution, setSolution] = useState("");
    // translations
    const { t } = useTranslation();


    // make sure some prviousely used states
    // go back to their initial values
    useEffect(() => {
        if(data[step].type == "GAP_FILL") {
            // go to next question
            setStep(p => p+1);
        }
        // making the check button is disabled again
        setIsDisabledBtn(true);
    }, [step]);

    // pass to the next question if still one
    function nextStepHandler() {
        // hide the continue drawer
        setTogleContinue(false);
        // go to next question
        setStep(p => p+1);
    }

    // showing/hiding the ask to exit drawer
    function togleLessonHandler() {
        setTogleExit(p => !p);
    }

    function singleAnswerSelected(answerText) {
        // make the check button active for click
        setIsDisabledBtn(false);
        // storing the user last choosen answer
        setSingleAnswer(answerText);
    }

    // if the user answered correctly
    function correctAnswerHandler() {
        // is correct answer
        setIsCorrect(true);
        // show the drawer
        setTogleContinue(true);
        // progress bar incrementation
        setProgress(p => p + (100/data.length))
    }

    /**
     * if the user answer is wrong
     * @param correctAnswer: solution to correct to the user 
     */ 
    function falseAnswerHandler(correctAnswer) {
        // is not correct answer
        setIsCorrect(false);
        // passing the correct answer to the continue drawer
        setSolution(correctAnswer);
        // show the drawer
        setTogleContinue(true);
        // pushing the question data in the wrong answers array
        // for later recapitulatif
        setWrongAnswers(p => [...p, data[step]]);
        // setting the current data object to be shown after
        // and pushing it into the array pipeline
        const wrong = Object.assign({}, data[step]);
        wrong.show_after = true;
        data.push(wrong);
    }


    /**
     * 
     * @param answerText: the text of the choice of the user
     * @param type: the type of the question, to know the way to process it!
     */
    function answerCheckHandler(answerText, type) {
        // getting the correct answer of current question
        // from the loaded data
        
        // handling true false question type
        if(type == QUESTION_TYPES.BOOLEAN) {
            // looking for the correct solution
            // then comparing it with what the user has answered !       
            for(let i=0; i<data[step].choices.length; i++) {
                // if it's the correct answer
                if(data[step].choices[i].is_correct) {
                    // we compare it with what the user answered
                    if(data[step].choices[i].text == answerText) {
                        // correct answer
                        correctAnswerHandler();
                    } else {
                        // false answer we send the correct solution !
                        falseAnswerHandler(data[step].choices[i].text);
                    }
                    // no need to complete the loop ! (memory optimisation)
                    break;
                }
            }
        }

        // handling the single media/text type of response
        if(type == QUESTION_TYPES.SINGLE_MEDIA || type == QUESTION_TYPES.SINGLE_TEXT) {
            // client answer should be already stored in the state => singleAnswer
            answerText = singleAnswer;
            // looking for the correct solution
            // then comparing it with what the user has answered !       
            for(let i=0; i<data[step].choices.length; i++) {
                // if it's the correct answer
                if(data[step].choices[i].is_correct) {
                    // we compare it with what the user answered
                    if(data[step].choices[i].text == answerText) {
                        // correct answer
                        correctAnswerHandler();
                    } else {
                        // false answer we send the correct solution !
                        falseAnswerHandler(data[step].choices[i].text);
                    }
                    // no need to complete the loop ! (memory optimisation)
                    break;
                }
            }
        }
    }

    return (
        <>
        {(data.length > step) ?
            <Flex 
                className="animate__animated animate__slideInUp animate__faster"
                backgroundColor="#24234f" 
                padding="20px"
                zIndex="1000"
                direction="column"
                minH={window.innerHeight}
            >
                {/* Button to quit the lesson + Current Lesson Title */}
                <Flex justifyContent="space-between">
                    {/* Exit Icon */}
                    <Icon as={RxCross2} boxSize={6} color="#FFF" onClick={togleLessonHandler}/>
                    <Text fontSize="xl" fontWeight="600" color="white">{t['course']}</Text>
                    <div></div>
                </Flex>
                <br />
                {/* Progress bar of the current launched lesson */}
                <Progress value={progress} colorScheme="whatsapp" borderRadius="8px" size="lg" marginBottom="15px" minH={"10px"}/>

                {/* Loading specific Card type & content */}
                <Flex flex={3}>
                    <SpecificQuestion 
                        questionType={data[step].type}
                        data={data[step]}
                        // listening to event from the child (singleMedia type)
                        singleAnswerSelected={singleAnswerSelected}
                        previousMistake={data[step].show_after}
                    />
                </Flex>

                {/* Button for validating the choosen answer - Two type exists (true/flase) or (Check) */}
                <Flex marginTop="20px" gap={2}>
                    {data[step].type != "BOOLEAN"? (
                        <Button 
                            onClick={() => answerCheckHandler("", data[step].type)}
                            colorScheme="#" backgroundColor="#2F4858" size="lg" isLoading={isDisabledBtn} spinner={t['check']} width="full">
                            <Text fontWeight="500" fontSize="lg" color="#fff">{t['check']}</Text>
                        </Button>
                    ) : (
                        <HStack width="full">
                            <Button colorScheme="#6a89f3" backgroundColor="#e84d42" width="full" size="lg" 
                                onClick={()=>answerCheckHandler("False", QUESTION_TYPES.BOOLEAN)}>
                                <Text fontWeight="500" fontSize="lg" color="#fff">{t['false']}</Text>
                            </Button>
                            <Button colorScheme="#6a89f3" backgroundColor="#34c759" width="full" size="lg" 
                                onClick={()=>answerCheckHandler("True", QUESTION_TYPES.BOOLEAN)}>
                                <Text fontWeight="500" fontSize="lg" color="#fff">{t['true']}</Text>
                            </Button>
                        </HStack>
                    )}
                </Flex>
            </Flex> 
                : 
            <LessonCompleted/>
        }

        {/* Exit lesson Drawer */}
        <QuitCourseDrawer show={togleExit} stayLessonHandler={togleLessonHandler} />
        {/* Question validation (correct answer/ wrong answer) */}
        <ContinueCourseDrawer show={togleContinue} isCorrect={isCorrect} answer={solution} nextQuestionHandler={nextStepHandler} />
        
        </>
    );
}

export default LaunchSpecificLesson;