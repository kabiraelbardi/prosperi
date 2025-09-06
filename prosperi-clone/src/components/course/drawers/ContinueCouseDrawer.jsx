import CustomBr from "@/components/shared/CustomBr";
import { useTranslation } from "@/context/Translation";
import { Button, Container, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";

function ContinueCourseDrawer(props) {

    const { t } = useTranslation();
    const { isCorrect, answer, show } = props;
    
    const [bgColor, setBgColor] = useState("#34c759");

    useEffect(() => {
        if(isCorrect) {
            setBgColor("#34c759");
        } else {
            setBgColor("#e84d42")
        }
    }, [isCorrect]);

    // sending event to the parent
    function nextQuestionHandler() {
        props.nextQuestionHandler();
    }

    return (
        show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="10px 20px 10px 20px"
            display="flex"
            flexDirection="column" 
            alignItems="start" 
            position="fixed"
            zIndex="10000"
            bottom="0px"
            backgroundColor="#FFF"
            borderTop="2px solid"
            borderColor={bgColor}
        >
            <Text fontSize="22px" fontWeight="700" color={bgColor}> 
                {isCorrect? t['amazing']: t['correct_solution'] }</Text>
            <Text fontSize="sm" fontWeight="600">
                {isCorrect? t['only_ac']: answer}
            </Text>
            <CustomBr space={15}/>
            <Button backgroundColor={bgColor} colorScheme="none" size={"lg"} width="full" fontSize="md" onClick={nextQuestionHandler}>
                {t['continue']}
            </Button>
        </Container>
    );
}

export default ContinueCourseDrawer;