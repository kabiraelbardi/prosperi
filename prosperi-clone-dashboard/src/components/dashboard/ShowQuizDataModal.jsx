import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button
} from '@chakra-ui/react';

import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableCaption,
    TableContainer,
  } from '@chakra-ui/react';

function ShowQuizDataModal(props) {

    const { isOpen, onOpen, onClose } = props.data;

    return (
        <>
        <Modal isOpen={isOpen} onClose={onClose} size={"full"} isCentered>
            <ModalOverlay />
            <ModalContent>
            <ModalHeader>Quiz data :</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
                <br/>
                <TableContainer maxH={"600px"} overflowY={"scroll"} >
                    <Table variant='simple'>
                        <Thead position="sticky" top={0} zIndex="100" backgroundColor="#fff">
                            <Tr>
                                <Th>Question</Th>
                                <Th>Answer</Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                        {props.quizData && Object.keys(props.quizData).map((e, k) => (
                            <Tr>
                                <Td><b>{e}</b></Td>
                                <Td>{props.quizData[e]}</Td>
                            </Tr>
                        ))}
                        </Tbody>
                    </Table>
                </TableContainer>
            </ModalBody>

            <ModalFooter>
                <Button colorScheme='blue' mr={3} onClick={onClose}>
                Close
                </Button>
            </ModalFooter>
            </ModalContent>
        </Modal>
        </>
    );
}

export default ShowQuizDataModal;