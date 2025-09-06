import { Flex, Skeleton, VStack } from "@chakra-ui/react";
function EmployeeSkelton() {
    return (
        <VStack direction="column" marginTop="30px" gap={4}>
            <Skeleton borderRadius="5px" width="300px" height="50px" />
            <Flex gap={3} wrap={"wrap"}>
                {Array(12).fill(0).map((e, k) => (
                    <Skeleton key={k} borderRadius="8px" height='150px' width="300px"/>
                ))}
            </Flex>
        </VStack>
    );
}

export default EmployeeSkelton;