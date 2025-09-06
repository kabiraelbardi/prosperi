import { CircularProgress, Container } from "@chakra-ui/react";

function TwoCircularBars() {
    return (
        <Container display="flex" flexDirection="column" justifyContent="center" alignItems="center" minH="100vh" backgroundColor="#fff">
            <CircularProgress isIndeterminate color="#5653fe" size='100px' thickness='5px' />
            <CircularProgress isIndeterminate color="#5653fe" size='50px' thickness='10px' position="absolute" />
        </Container>
    );
}

export default TwoCircularBars;