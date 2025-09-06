import { getAllUsers } from '@/services/UserService';
import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer,
    Flex,
    Avatar,
    Text,
    Badge,
    Icon,
    Button,
    ButtonGroup,
    Input,
    InputGroup,
    InputLeftElement,
    useDisclosure,
    useToast,
    useMediaQuery
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { BsCheckCircleFill, BsSearch, BsFillEyeFill } from "react-icons/bs";
import { RxCrossCircled } from "react-icons/rx";
import UsersTableSkelton from '../shared/skeltons/UserTableSkelton';
import queryUsers from '@/hooks/react-query/UsersRQ';
import styles from "@/styles/UserTable.module.css";
import ShowQuizDataModal from './ShowQuizDataModal';
import { getOneQuize } from '@/services/QuizService';


const sharedStyle = {
    "backgroundColor": "black", 
    "color": "white"
}

function UsersTable() {

    const [isLessThan800] = useMediaQuery('(max-width: 800px)')
    const [data, setData] = useState([]);
    const [users, setUsers] = useState([]);
    const [userQuizData, setUserQuizData] = useState(null);
    const [activeStyle, setActiveStyle] = useState(0);
    // Quiz Show Data Modal
    const { isOpen, onOpen, onClose } = useDisclosure();
    const toast = useToast();
    const { isFetching, isLoading, data: list, isError, error } = queryUsers();


    useEffect(() => {
        if(list) {
            setData(list.data);
            setUsers(list.data);
        }
    }, [isLoading]);

    function filterAllUsersHandler() {
        setUsers(data);
        setActiveStyle(0);
    }

    function filterActiveUsersHandler() {
        let activeUsers = data.filter(e => e.is_active);
        setUsers(activeUsers);
        setActiveStyle(1);
    }

    function filterInactiveUsersHandler() {
        let inactiveUsers = data.filter(e => !e.is_active);
        setUsers(inactiveUsers);
        setActiveStyle(2);
    }

    function filterNewsSubsHandler() {
        let subs = data.filter(e => e.is_news_active);
        setUsers(subs);
        setActiveStyle(3);
    }

    function filterNewsUnsubsHandler() {
        let unsubs = data.filter(e => !e.is_news_active);
        setUsers(unsubs);
        setActiveStyle(4);
    }

    function searchHandler(event) {
        let search_term = event.target.value;
        setActiveStyle(0);
        let filteredList = data.filter(
            e => e.email.toLowerCase().includes(search_term.toLowerCase()) || e.username.toLowerCase().includes(search_term.toLowerCase()) );
        setUsers(filteredList);
    }

    function getUserQuizData(id) {
        getOneQuize(id)
        .then(res => {
            setUserQuizData(res.data);
            onOpen();
        })
        .catch( err => {
            toast({
                title: 'Not Found !',
                description: "No Quiz Data Found for this user!",
                status: 'error',
                duration: 3000,
                isClosable: true,
                position: "top"
              })
        });
    }
    
    if(isLoading) return <UsersTableSkelton />

    return (
        <Flex direction="column" gap={5} marginBottom="100px">
            <Flex direction="column">
                <Text fontSize="xl" fontWeight="700">
                    All app users
                </Text>
                <Text fontSize="sm" fontWeight="600" color="gray">
                    See all app users (leads, active users)
                </Text>
            </Flex>
            <Flex justifyContent="space-between" gap={5} direction={isLessThan800? "column": "row"}>
                <ButtonGroup size='md' display={'flex'} flexDirection={isLessThan800? "column": "row"} variant='outline' isAttached={!isLessThan800}>
                    <Button 
                        sx={activeStyle==0 && sharedStyle} 
                        _hover={{ bg: "black", color: "white" }}
                        onClick={filterAllUsersHandler}
                    >
                        View All
                    </Button>
                    <Button 
                        sx={activeStyle==1 && sharedStyle} 
                        _hover={{ bg: "black", color: "white" }}
                        onClick={filterActiveUsersHandler}
                    >
                        Active Users
                    </Button>
                    <Button 
                        sx={activeStyle==2 && sharedStyle} 
                        _hover={{ bg: "black", color: "white" }}
                        onClick={filterInactiveUsersHandler}
                    >
                        Potential Users
                    </Button>
                    <Button 
                        sx={activeStyle==3 && sharedStyle} 
                        _hover={{ bg: "black", color: "white" }}
                        onClick={filterNewsSubsHandler}
                    >
                        News Subscribers
                    </Button>
                    <Button 
                        sx={activeStyle==4 && sharedStyle} 
                        _hover={{ bg: "black", color: "white" }}
                        onClick={filterNewsUnsubsHandler}
                    >
                        News Unsubscribers
                    </Button>
                </ButtonGroup>
                <InputGroup width="300px" size="lg">
                    <InputLeftElement pointerEvents='none' children={<BsSearch color='gray.300' />} />
                    <Input onChange={searchHandler} placeholder='Search...' />
                </InputGroup>
            </Flex>
            <TableContainer className={styles.tableScroll} maxH={"500px"} overflowY={"scroll"} maxW={isLessThan800 && "350px"}>
                <Table variant='simple'>
                    <Thead position="sticky" top={0} zIndex="100" backgroundColor="#fff">
                        <Tr>
                            <Th>Users</Th>
                            <Th>Password</Th>
                            <Th>Status</Th>
                            <Th>News Active</Th>
                            <Th>Quiz Data</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {users.length == 0 && 
                            <Tr>
                                <Td>No users Found !</Td>
                                <Td></Td>
                                <Td></Td>
                                <Td></Td>
                                <Td></Td>
                            </Tr>
                        }
                        {users.map( (user, key) => (
                            <Tr key={key}>
                                <Td>
                                    <Flex gap={3} alignItems="center">
                                        <Avatar boxSize={8} />
                                        <Flex direction="column">
                                            <Text fontSize="md" fontWeight="600">{user.username}</Text>
                                            <Text fontSize="md" color="gray">{user.email}</Text>
                                        </Flex>
                                    </Flex>
                                </Td>
                                <Td>
                                    {user.password}
                                </Td>
                                <Td>
                                    {user.is_active? 
                                        <Badge variant='solid' colorScheme='green' borderRadius="8px" padding="2px 10px">Active</Badge>:
                                        <Badge variant='solid' colorScheme='red' borderRadius="8px" padding="2px 10px">Inactive</Badge>
                                    }
                                </Td>
                                <Td textAlign="center">
                                    {user.is_news_active? 
                                        <Icon as={BsCheckCircleFill} boxSize={6} color="green" />:
                                        <Icon as={RxCrossCircled} boxSize={7} color="red" />
                                    }
                                </Td>
                                <Td textAlign="center">
                                    <Icon as={BsFillEyeFill} boxSize={8} cursor="pointer" onClick={() => getUserQuizData(user._id)} />
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
            {/* Quiz Modal */}
            <ShowQuizDataModal data={{ isOpen, onOpen, onClose }} quizData={userQuizData} />
        </Flex>
    );
}

export default UsersTable;