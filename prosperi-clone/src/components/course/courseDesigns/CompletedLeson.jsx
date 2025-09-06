import { Box, Flex, Image, Text } from "@chakra-ui/react";

function CompletedLeson(props) {

    const {courseId, position, title} = props;

    function PopoverShowUp(e) {
        //args: event, isFutureCourse, number of yellow stars, selected course id, is a Completed course
        props.PopoverShowUp(e, false, 4, courseId, true);
    }

    return (
        <Box
            marginRight={position}
            marginBottom="30px"
        >
            <Flex direction="column" alignItems={"center"}>
                <Flex
                    width="120px" 
                    height="80px"
                    justifyContent="center"
                    alignItems="center"
                >
                    <Box 
                        position="relative"
                        borderRadius="50px"
                        cursor="pointer"
                    >
                        <Image 
                            src="completed_topic.svg" 
                            onClick={(e) => PopoverShowUp(e)}
                        />
                    </Box>
                </Flex>
                <Text fontWeight="500" fontSize="lg" color="white" inlineSize="150px" overflowWrap="break-word" textAlign="center">{title}</Text>
            </Flex>
        </Box>
    );
}

export default CompletedLeson;