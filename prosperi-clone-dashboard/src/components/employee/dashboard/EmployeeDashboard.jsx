import ShowQuizDataModal from "@/components/dashboard/ShowQuizDataModal";
import StatCard from "@/components/shared/StatCard";
import EmployeeSkelton from "@/components/shared/skeltons/EmployeeSkelton";
import queryUsers from "@/hooks/react-query/UsersRQ";
import { getOneQuize } from "@/services/QuizService";
import { Divider, Flex, Icon, Input, InputGroup, InputLeftElement, Text, useDisclosure, useToast } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaUser } from "react-icons/fa";

function EmployeeDashboard() {
    
    const { isFetching, isLoading, data: list, isError, error } = queryUsers();
    const [data, setData] = useState([]);
    const [users, setUsers] = useState([]);
    const [userQuizData, setUserQuizData] = useState(null);
    // Quiz Show Data Modal
    const { isOpen, onOpen, onClose } = useDisclosure();
    const toast = useToast();
    
    useEffect(() => {
        if(list) {
            setData(list.data);
            setUsers(list.data);
        }
    }, [isLoading]);

    /**
     * Serach by email & username
     * @param {string} event: search keyword 
     */
    function searchHandler(event) {
        let search_term = event.target.value;
        let filteredList = data.filter(
            e => e.email.toLowerCase().includes(search_term.toLowerCase()) || e.username.toLowerCase().includes(search_term.toLowerCase()) );
        setUsers(filteredList);
    }

    /**
     * Looking for quiz data for a specific user
     * @param {string} id : user id to look for quiz
     */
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


    if(isLoading) return <EmployeeSkelton />

    return (
        <Flex direction="column" gap={30} alignItems="center">
            <InputGroup width="300px" size="lg">
                <InputLeftElement pointerEvents='none' children={<BsSearch color='gray.300' />} />
                <Input onChange={searchHandler} placeholder='Search...' />
            </InputGroup>
            <Flex justifyContent="center" gap={5} flexWrap="wrap">
                {users.map((item, key) => (
                    item.is_active && (
                        <Flex
                            key={key}
                            className="animate__animated animate__bounceIn"
                            padding="15px" 
                            borderRadius="8px" 
                            border="1px solid #eee"
                            cursor="pointer"
                            _hover={{ bg: "black", color: "white" }}
                            alignItems="center"
                            gap={3}
                            onClick={() => getUserQuizData(item._id)}
                        >
                            <Icon as={FaUser} boxSize={10}/>
                            <Divider orientation='vertical'  />
                            <Flex 
                                direction="column"
                                gap={3}
                            >
                                <Text fontSize="xl" fontWeight="800">{item.username}</Text>
                                <Text fontSize="lg" fontWeight="500">{item.email}</Text>
                            </Flex>
                            
                        </Flex>
                    )
                ))}
            </Flex>
            {/* Quiz Modal */}
            <ShowQuizDataModal data={{ isOpen, onOpen, onClose }} quizData={userQuizData} />
        </Flex>
    );
}

export default EmployeeDashboard;