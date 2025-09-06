import { Flex, HStack, Skeleton } from "@chakra-ui/react";

function StatCardSkelton({size}) {
    return (
        <HStack justifyContent="space-between" gap={5}>
            {Array(size).fill(0).map((e, k) => (
                <Skeleton key={k} borderRadius="8px" height='150px' width="full"/>
            ))}
        </HStack>
    );
}

export default StatCardSkelton;