import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalBody,
    Flex,
    Image,
    Button,
    Text
  } from '@chakra-ui/react'
import { useRouter } from 'next/router';

function PopupReceiveEmail(props) {

    const { isOpen, onOpen, onClose } = props.data;

    const router = useRouter();

    function redirectToLandingPage() {
        router.replace("/selling-page");
    }

    return (
        <>
        {/* Modal */}
        <Modal isOpen={isOpen} onClose={onClose} isCentered size="sm">
            <ModalOverlay />
            <ModalContent sx={{ padding: "20px" , borderRadius: "10px"}}>
            
            <ModalBody>
                <Flex direction="column" gap={3} justifyContent="center" alignItems="center" textAlign="center">
                    <Text fontSize="xl" fontWeight="700">
                        Do you want to receive emails with special offers, <b style={{color: "#0084ff"}}>investing know-how</b> and market digests?
                    </Text>
                    <Image src="/cashmoney.webp" height="121px" width="74px"/>
                </Flex>
                <br />
                <Button
                    boxShadow="rgb(0 132 255 / 51%) 0px 4px 7px" 
                    size="lg" width="full" fontSize="15px" colorScheme="none" backgroundColor="#0084ff" onClick={redirectToLandingPage}>
                    Yes, I'm in
                </Button>
                <Button size="lg" width="full" fontSize="14px" variant="unstyled" onClick={redirectToLandingPage} textColor="gray">
                    I know everything about investements
                </Button>
            </ModalBody>
            </ModalContent>
        </Modal>
        </>
    );
}

export default PopupReceiveEmail;