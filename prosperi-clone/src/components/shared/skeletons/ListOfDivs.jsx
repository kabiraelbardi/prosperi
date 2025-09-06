import { Skeleton, Stack } from "@chakra-ui/react";

function ListOfDivs({number, height}) {
    return (
        <Stack padding="20px">
            {Array(number).fill(0).map( (e, k) => (
                <Skeleton borderRadius="8px" key={k} height={height+"px"} />
            ))}
        </Stack>
    );
}

export default ListOfDivs;