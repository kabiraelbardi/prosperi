import { Flex, Icon, Image, Progress, Text } from "@chakra-ui/react";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

function QuizProgressBar(props) {

    const {step, progress} = props;

    function goBackHandler() {
        props.stepBack();
    }

    return (
        <Flex
            direction="column"
            gap={5}
            padding="20px 20px"
        >
            <Flex 
                alignItems="center"
                justifyContent="space-between"
            >
                <Icon cursor="pointer" style={ step==1 && {visibility: "hidden"}} as={MdOutlineKeyboardArrowLeft} boxSize={9} color="gray.400" onClick={goBackHandler} />
                <Image src="/brand/investor-academy-logo.svg" width="150px" height="50px" />
                <Text fontSize="sm">
                    <b style={{color: "#2F4858"}}>{step}/</b>25
                </Text>
            </Flex>
            <Flex
                alignItems="center"
                gap={2}
            >
                <Progress size='sm' value={progress} colorScheme="whatsapp" backgroundColor="#F5F5F5" borderRadius="8px" width="170px" />
                <Progress size='sm' value={progress>100? progress-100: 0} colorScheme="whatsapp" backgroundColor="#F5F5F5" borderRadius="8px" width="170px" />
                <Progress size='sm' value={progress>200? progress-200: 0} colorScheme="whatsapp" backgroundColor="#F5F5F5" borderRadius="8px" width="170px" />
            </Flex>
        </Flex>
    );
}

export default QuizProgressBar;