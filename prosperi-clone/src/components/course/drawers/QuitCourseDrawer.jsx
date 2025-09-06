import { useTranslation } from "@/context/Translation";
import { Button, Container, Text } from "@chakra-ui/react";
import { useRouter } from "next/router";

function QuitCourseDrawer(props) {

    const { t } = useTranslation();
    const router = useRouter();

    // sending event to the parent
    function stayLessonHandler() {
        props.stayLessonHandler();
    }

    return (
        props.show &&
        <Container
            className="animate__animated animate__slideInUp animate__faster"
            padding="20px"
            display="flex"
            flexDirection="column" 
            alignItems="center" 
            gap={3}
            position="fixed"
            zIndex="10000"
            bottom="0px"
            backgroundColor="#FFF"
        >
            <Text fontSize="xl" fontWeight="600">{t['aysywq']}</Text>
            <Text fontSize="sm">{t['apsl']}</Text>
            <Button 
                variant="outline" 
                size={"lg"} 
                width="full" 
                fontSize="md" 
                color="#2F4858" 
                borderColor="#2F4858"
                onClick={() => router.push("/courses")}
            >
                {t['quit']}
            </Button>
            <Button 
                backgroundColor="#2F4858" 
                colorScheme="none" 
                size={"lg"} 
                width="full" 
                fontSize="md"
                onClick={stayLessonHandler}
            >
                {t['stay']}
            </Button>
        </Container>
    )
}

export default QuitCourseDrawer;