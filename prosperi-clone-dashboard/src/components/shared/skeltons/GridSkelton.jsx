import { HStack, Skeleton, Stack } from "@chakra-ui/react";

function GridSkelton() {
    return (
        <HStack direction="column" marginTop="30px">
            <Skeleton borderRadius="5px" width="50%" height="500px" />
            <Skeleton borderRadius="5px" width="50%" height="500px" />
        </HStack>
    );
}

export default GridSkelton;