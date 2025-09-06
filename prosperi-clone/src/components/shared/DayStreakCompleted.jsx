import CustomBr from "@/components/shared/CustomBr";
import { Avatar, Button, Container, Image, Text, VStack } from "@chakra-ui/react";
function DayStreakCompleted(props) {
    
    const {show, setShow} = props;

    return (
        show &&
        <Container
            className="animate__animated animate__zoomInDown animate__faster"
            padding="20px"
            display="flex"
            flexDirection="column"  
            justifyContent="center"
            alignItems="center"
            gap={3}
            position="fixed"
            top={0}
            zIndex="4000"
            height="100vh"
            border="1px solid #ddd"
            borderRadius="10px"
            backgroundColor="#FFF"
        >
            <Image src="/fire_icon.svg"  width="200px"/>
            <VStack spacing={10}>
                <Text fontSize="2xl" fontWeight="600">You're awesome</Text>
                <Text fontSize="md" width={"300px"} textAlign="center">
                    You've completed today's task.
                    Don't forget <b>to invest $5k tommow </b> to keep your streak.
                </Text>
            </VStack>
            <CustomBr space={0}/>
            <Button 
                position="fixed"
                bottom="20px"
                backgroundColor="#2F4858" 
                colorScheme="none" 
                size={"lg"} 
                width="80%" 
                fontSize="md"
                onClick={() => setShow(false)}
            >
                Continue
            </Button>
        </Container>
    );
}

export default DayStreakCompleted;