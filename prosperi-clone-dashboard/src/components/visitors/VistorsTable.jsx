import {
    Table,
    Thead,
    Tbody,
    Tfoot,
    Tr,
    Th,
    Td,
    TableCaption,
    TableContainer,
    useMediaQuery,
} from '@chakra-ui/react';
import { Grid, GridItem, Text } from "@chakra-ui/react";
import VisitorsMap from "./VisitorsMap";
import styles from "@/styles/VisitorsTable.module.css";

function VisitorsTable({data}) {

    const [isLessThan800] = useMediaQuery('(max-width: 800px)')

    return (
        <>
        <Text fontSize="24px" fontWeight={600}>
            Todays Visitor Location
        </Text>
        <Grid templateColumns={isLessThan800?'repeat(1, 1fr)': 'repeat(2, 1fr)'} gap={3}>
            <GridItem>
                <VisitorsMap data={data} isMobile />
            </GridItem>
            <GridItem>
                <TableContainer className={styles.tableScroll} maxH={"400px"} overflowY={"scroll"} maxW={isLessThan800 && "350px"} overflowX={"scroll"}>
                    <Table variant='simple'>
                        <Thead>
                        <Tr>
                            <Th>Channel</Th>
                            <Th>Country</Th>
                            <Th>City</Th>
                            <Th>Region</Th>
                        </Tr>
                        </Thead>
                        <Tbody>
                            {data.map((elmt, key) => (
                                <Tr key={key}>
                                    <Td textTransform="capitalize">{elmt.channel}</Td>
                                    <Td>{elmt.country}</Td>
                                    <Td>{elmt.city}</Td>
                                    <Td>{elmt.region}</Td>
                                </Tr>
                            ))}
                        </Tbody>
                    </Table>
                </TableContainer>
            </GridItem>
        </Grid>
        </>
    );
}

export default VisitorsTable;