import DynamicLessonCircle from "@/components/shared/icons/DynamicLessonCircle";
import { useUserProgress } from "@/context/UserProgress";
import { Box, Flex, Image, Text } from "@chakra-ui/react";

function CurrentLeson(props) {

    const {position, image, title} = props;
    // getting the user state
    const { courseLevel } = useUserProgress();

    function PopoverShowUp(e) {
        //args: event, isFutureCourse, number of yellow stars
        props.PopoverShowUp(e, false, courseLevel.lessonNumber);
    }
    
    return (
        <Box
            marginRight={position}
            marginBottom="30px"
        >
            <Flex direction="column" alignItems={"center"}>
                <Flex
                    width="120px" 
                    height="120px"
                    justifyContent="center"
                    alignItems="center"
                >
                    <DynamicLessonCircle completedLessons={courseLevel.lessonNumber} />
                    <Box 
                        position="relative"
                        backgroundColor="#FFF"
                        padding="10px"
                        borderRadius="50px"
                        cursor="pointer"
                    >
                        <Image
                            src={image} 
                            width="48px"
                            onClick={(e) => PopoverShowUp(e)}
                        />
                        <Image src="gray_star.svg" position="absolute" left="90%" top="70%"/>
                    </Box>
                </Flex>
                <Text fontWeight="500" fontSize="lg" color="white" inlineSize="150px" overflowWrap="break-word" textAlign="center">{title}</Text>
            </Flex>
        </Box>
    );
}

export default CurrentLeson;