import { Box, Flex, Image, Text } from "@chakra-ui/react";

function FuturLeson(props) {

    const {position, image, title} = props;

    function PopoverShowUp(e, isFuturLeson) {
        props.PopoverShowUp(e, isFuturLeson);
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
                        filter="grayscale(1)"
                        position="relative"
                        backgroundColor="#FFF"
                        padding="10px"
                        borderRadius="50px"
                        cursor="pointer"
                    >
                        <Image
                            src={image} 
                            width="48px"
                            onClick={(e) => PopoverShowUp(e, true)}
                        />
                    </Box>
                </Flex>
                <Text fontWeight="500" fontSize="lg" color="white" inlineSize="150px" overflowWrap="break-word" textAlign="center">{title}</Text>
            </Flex>
        </Box>
    );
}

export default FuturLeson;