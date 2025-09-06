import { Skeleton, SkeletonText, Stack } from "@chakra-ui/react";

function UsersTableSkelton({onlyTable}) {
    return (
        <Stack>
            {!onlyTable && (
                <>
                <Skeleton borderRadius="5px" width="200px" height="30px" />
                <Skeleton borderRadius="5px" width="300px" height="20px" />
                <br />
                <Skeleton borderRadius="5px" width="700px" height="30px" />
                <br />
                </>
            )}
            // table skeleton
            {Array(8).fill(0).map((_, key) => (
                <Skeleton key={key} borderRadius="5px" height="40px" />
            ))}
        </Stack>
    );
}

export default UsersTableSkelton;