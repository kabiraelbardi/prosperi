import { queryAffiliateClickers } from '@/hooks/react-query/AffiliateRQ';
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
    Input,
    InputGroup,
    InputLeftElement,
    useMediaQuery
} from '@chakra-ui/react';
import UsersTableSkelton from '../shared/skeltons/UserTableSkelton';
import { BsSearch } from 'react-icons/bs';
import { useEffect, useState } from 'react';


// List of users who clicked the affiliate link
function AffiliateClickersList() {

    const [isLessThan800] = useMediaQuery('(max-width: 800px)');
    const [data, setData] = useState([]);
    const [users, setUsers] = useState([]);
    const { isLoading, data: list, isError } = queryAffiliateClickers();

    useEffect(() => {
        if(list) {
            setData(list.data);
            setUsers(list.data);
        }
    }, [isLoading]);


    function searchHandler(event) {
        let search_term = event.target.value;
        let filteredList = [];
        if(isNaN(+search_term)) {
            filteredList = data.filter(e => e.userInfo.email.toLowerCase().includes(search_term.toLowerCase()) || e.userInfo.username.toLowerCase().includes(search_term.toLowerCase()) );
        } else {
            filteredList = data.filter(e => e.click_count >= +search_term);
        }   
        setUsers(filteredList);
    }


    if(isLoading) return <UsersTableSkelton />

    return (
        <Flex direction="column" gap={10}>
            <Flex justifyContent="space-between" alignItems="center">
                <Flex direction="column">
                    <Text fontSize="xl" fontWeight="700">List of users who clicked the link</Text>
                    <Text fontSize="sm" fontWeight="600" color="gray">Edit the broker affiliate link</Text>
                </Flex>
                <InputGroup width="300px" size="lg">
                    <InputLeftElement pointerEvents='none' children={<BsSearch color='gray.300' />} />
                    <Input onChange={searchHandler} placeholder='Search...' />
                </InputGroup>
            </Flex>
            <TableContainer maxH={"500px"} overflowY={"scroll"} maxW={isLessThan800 && "350px"}>
                <Table variant='simple'>
                    <Thead position="sticky" top={0} zIndex="100" backgroundColor="#fff">
                        <Tr>
                            <Th>Users</Th>
                            <Th>Clicks number</Th>
                            <Th>Last Click Date Time</Th>
                            <Th>
                            
                            </Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {users.length == 0 && 
                            <Tr>
                                <Td>No users Found !</Td>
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
                                            <Text fontSize="md" fontWeight="600">{user.userInfo.username}</Text>
                                            <Text fontSize="md" color="gray">{user.userInfo.email}</Text>
                                        </Flex>
                                    </Flex>
                                </Td>
                                <Td>
                                    <Badge variant='solid' colorScheme='green' borderRadius="8px" padding="2px 10px">{user.click_count}</Badge>
                                </Td>
                                <Td>
                                    {user.last_click_time}
                                </Td>
                            </Tr>
                        ))}
                    </Tbody>
                </Table>
            </TableContainer>
        </Flex>
    );
}

export default AffiliateClickersList;