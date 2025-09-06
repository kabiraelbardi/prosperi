import { Tabs, TabList, TabPanels, Tab, TabPanel, Container, Grid } from '@chakra-ui/react'

function CustomTabs(props) {

    // data is an array of objects
    // {
    //    tabName: string,
    //    content: jsx   
    // }
    const { data } = props;

    return (
        <Container minW="full" marginTop="30px" minH="90vh">
            <Tabs variant="unstyled">
                <TabList sx={{
                    backgroundColor: "#d6d8dc",
                    borderRadius: "10px",
                    padding: "3px",
                    marginLeft: "10px",
                    marginRight: "10px",
                    height:"36px"
                }}>
                    <Container padding="0px" minW="full" >
                        <Grid templateColumns='repeat(2, 1fr)' height="30px">
                            {/* listing tab names */}
                            {data.map((e, k) => (
                                <Tab key={k} height="30px" fontWeight="600" _selected={{ color: '#7184fe' , bg: 'white', borderRadius: "8px" }}>{e.tabName}</Tab>
                            ))}
                        </Grid>
                    </Container>
                </TabList>
                <TabPanels>
                    {/* listing tabs contents */}
                    {data.map((e, k) => (
                        <TabPanel key={k}>
                            {e.content}
                        </TabPanel>
                    ))}
                </TabPanels>
            </Tabs>
        </Container>
    );
}

export default CustomTabs;