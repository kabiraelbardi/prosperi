import { useTranslation } from "@/context/Translation";
import { useUserProgress } from "@/context/UserProgress";
import { Button, Flex, HStack, Image, Text, Icon } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { BsFillTriangleFill } from "react-icons/bs";

function StartLeconPopOverV2(props) {

    // accessing translation data
    const { t } = useTranslation();
    // destructuring data from props
    const {show, xpos, ypos, isFuturLeson, completedLessons, courseId} = props.data;
    // use Router for navifation
    const router = useRouter();
    // we get courseId and lessonId from the context (contains up to date user progress)
    const { courseLevel } = useUserProgress();

    /**
     * Starting the lesson (corresponding one to the choice of the user!)
     */
    function startLessonHandler() {
        if(courseId != undefined) {
            // if courseId exist, it means that's an old completed course
            // we go to /courses/${courseId}/lessons/4 (last lesson)
            router.push(`/courses/${courseId}/lessons/4`);
        } else {
            // if course Id doesn't exist, that mean the user clicked on the current course
            // we go to /courses/${courseId}/lessons/${lessonId}+1 (the next not finished lesson !)
            router.push(`/courses/${courseLevel.courseId}/lessons/${courseLevel.lessonNumber+1}`);
        }
    }

    return (
        <>
            {
                isFuturLeson? (
                    <Flex style={{ 
                        zIndex: "1000",
                        width: "300px",
                        padding: "15px",
                        borderRadius: "10px", 
                        backgroundColor:"#FFF", 
                        visibility: !show? "hidden": "", 
                        position: "absolute", 
                        left: xpos, 
                        top: ypos
                    }}
                        direction="column"
                        gap={4}
                        position="relative"
                    >
                        <Icon as={BsFillTriangleFill} position="absolute" inset="-10px 130px" color="white" />
                        <Text textAlign="center" fontSize="md" fontWeight="600" color="#636366">
                            {t['cala']}
                        </Text>
                    </Flex>
                ) : (
                    <Flex style={{ 
                        zIndex: "1000",
                        width: "300px",
                        padding: "15px",
                        borderRadius: "10px", 
                        backgroundColor:"#FFF", 
                        visibility: !show? "hidden": "", 
                        position: "absolute", 
                        left: xpos, 
                        top: ypos
                    }}
                        direction="column"
                        gap={4}
                        position="relative"
                    >
                        <Icon as={BsFillTriangleFill} position="absolute" inset="-10px 130px" color="white" />
                        <Flex direction="row" justifyContent="space-between">
                            <Text fontSize="md" fontWeight="600" color="#636366">{t['lesson']} 0/4</Text>
                            <HStack backgroundColor="#fff5e5" padding="1px" borderRadius="3px">
                                <Text fontSize="md" fontWeight="600" color="#ff9977">+$4,000</Text>
                                <Image src="cash_icon.svg" width="14px"/>
                            </HStack>
                        </Flex>
                        <Flex direction="row" justifyContent="space-between">
                            {Array(4).fill(0).map( (e, k) => (
                                (k<completedLessons)? <Image src="yellow_star.png" width="40px"/> : <Image src="gray_star.svg" width="40px"/>
                            ))}
                        </Flex>
                        <Button color="white" colorScheme="none" backgroundColor="#2F4858" onClick={startLessonHandler}>
                            {t['start_lesson']}
                        </Button>
                    </Flex>
                )
            }
        </>
        
    );
}

export default StartLeconPopOverV2;