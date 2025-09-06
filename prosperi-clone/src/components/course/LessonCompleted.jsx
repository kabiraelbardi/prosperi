import { Box, Button, Container, Flex, HStack, Icon, Image, Text, VStack } from "@chakra-ui/react";
import { RxCross2 } from "react-icons/rx";
import CustomBr from "../shared/CustomBr";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useUserProgress } from "@/context/UserProgress";
import { updateUserProgress } from "@/services/ProgressService";
import { useSession } from "next-auth/react";

function LessonCompleted() {

    // router
    const router = useRouter();
    // getting the user progress context
    const { availableCash, setAvailableCash, courseLevel, setCourseLevel } = useUserProgress();
    // is a new lesson state
    const [isNewLesson, setIsNewLesson] = useState(false);
    // geeting userID from session
    const { data: session, status } = useSession();

    useEffect(() => {
        // fetching values
        let oldCourse = courseLevel.courseId;
        let oldLesson = courseLevel.lessonNumber;
        let currentCourse = router.query.details[0];
        let currentLesson = router.query.details[2];

        // updating the user cash only if the completed lesson is an new one
        // if current course is biger than the old course
        // we update without even checking the lesson
        if(currentCourse > oldCourse) setIsNewLesson(true);
        // if current course is equal to the old one
        // we go check if the current lesson is bigger
        else if(currentCourse == oldCourse) {
            if(currentLesson > oldLesson) setIsNewLesson(true);
        }
        // if update got True
        // we update the context and send request to backend (update database)
        if(isNewLesson && status != "loading") {
            // context update
            setCourseLevel({
                courseId: currentCourse,
                lessonNumber: currentLesson
            });
            setAvailableCash(p => +p + 1000);
            // backend update
            updateUserProgress(session.user.name.split('|')[0], +currentCourse, +currentLesson)
            .then(res => {
                console.log(res);
            })
            .catch(err => {
                console.log(err);
            })
        }
        // cleanup callback
        () => {}
    }, [isNewLesson, session]);

    return (
        <Container style={{
            display: "flex",
            flexDirection: "column",
            minWidth: "lg",
            minHeight: "100%",
            zIndex: "2000",
            top: "0",
            bottom: "0",
            position: "fixed",
            padding: "0px"
        }}>
            <Flex
                direction="column"
                flex={2}
                padding="20px 20px 0px" 
                background="linear-gradient(rgb(43, 43, 88) 0%, rgb(34, 17, 105) 100%)"
            >
                <Flex justifyContent="space-between" alignItems="center">
                    {/* Exit Icon */}
                    <Icon as={RxCross2} boxSize={6} color="#FFF"/>
                    <div></div>
                    <HStack>
                        <Image src="/cash_icon.svg" />
                        <Text fontSize="lg" fontWeight="600" color="white">${availableCash}</Text>
                    </HStack>
                </Flex>
                <br />
                <VStack flex={2} position={"relative"}>
                    <Text flex={1} fontSize="2xl" fontWeight="600" color="white">Lesson complete!</Text>
                    <Image flex={2} src="/lesson-completed.svg" width="250px" position="absolute" bottom="0"/>
                </VStack>
            </Flex>
            <Box
                flex={1}
                padding="20px"
                backgroundColor="#fff"
            >
                <Flex 
                    justifyContent="space-between"
                    backgroundColor="#FFF"
                    padding="15px 20px"
                    border="1px solid #ddd"
                    borderBottom="0px"
                    borderRadius="5px 5px 0px 0px"
                >
                    <Text fontSize="xl" fontWeight="600">Score</Text>
                    <HStack backgroundColor="#eaf9ee" padding="2px 10px" borderRadius="20px" spacing={1}>
                        <Image src="/chart_icon_green.svg" />
                        <Text fontSize="xl" fontWeight="600" color="#34c759">93%</Text>
                    </HStack>
                </Flex>
                <Flex 
                    justifyContent="center"
                    backgroundColor="#FFF"
                    padding="10px"
                    border="1px solid #ddd"
                    borderRadius="0px 0px 5px 5px"
                    textColor="gray"
                >
                    <Text fontSize="15px" fontWeight="600">You beat the average score by <b style={{color: "#34c759"}}>11%</b></Text>
                </Flex>
                <CustomBr space={15}/>
                <Flex 
                    justifyContent="space-between"
                    backgroundColor="#FFF"
                    padding="15px 20px"
                    border="1px solid #ddd"
                    borderRadius="5px"
                >
                    <Text fontSize="xl" fontWeight="600">Cash earned</Text>
                    <HStack backgroundColor="#fff5e5" padding="2px 10px" borderRadius="20px" spacing={1}>
                        <Image src="/cash_icon.svg" />
                        <Text fontSize="xl" fontWeight="600" color="#ff9977">{isNewLesson? "1000": "0"}</Text>
                    </HStack>
                </Flex>
                <CustomBr space={15}/>
                <Button colorScheme="#" backgroundColor="#2F4858" size="lg" minW="full" onClick={() => router.push("/courses")}>
                    <Text fontWeight="500" fontSize="md" color="#fff">Continue</Text>
                </Button>
            </Box>
        </Container>
    );
}

export default LessonCompleted;