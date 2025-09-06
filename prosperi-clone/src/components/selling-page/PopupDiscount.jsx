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
import CustomBr from '../shared/CustomBr';

function PopupDiscount(props) {

    const { isOpen } = props.data;

    const router = useRouter();

    function redirectToLandingPage() {
        router.replace("/selling-page/discount");
    }

    return (
        <>
        {/* Modal */}
        <Modal isOpen={isOpen} isCentered size="sm">
            <ModalOverlay />
            <ModalContent sx={{ padding: "20px" , borderRadius: "10px"}}>
            
            <ModalBody>
                <Flex direction="column" gap={3} justifyContent="center" alignItems="center" textAlign="center">
                    <Image src="/discount_75.webp" width="175px" height="205px" />
                    <CustomBr/>
                    <Text fontSize="2xl" fontWeight="700">Special offer</Text>
                    <Text fontSize="sm">
                        We want you to find success so we are offering you a 
                        discount to try our proven learning program and grow wealth
                    </Text>
                </Flex>
                <br />
                <Button
                    boxShadow="rgb(0 132 255 / 51%) 0px 4px 7px" 
                    size="lg" width="full" fontSize="15px" colorScheme="none" backgroundColor="#0084ff" onClick={redirectToLandingPage}>
                    GET 75% DISCOUNT
                </Button>
            </ModalBody>
            </ModalContent>
        </Modal>
        </>
    );
}

export default PopupDiscount;