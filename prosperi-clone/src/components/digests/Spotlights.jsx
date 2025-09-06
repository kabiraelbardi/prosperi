import { spotlights } from "@/utils/data/spotlights";
import { Button, Container, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import { useState, useEffect } from 'react';
import SpotlightItem from "./SpotlightItem";
import { getNews } from "@/services/DigestsService";
import ListOfDivs from "../shared/skeletons/ListOfDivs";
import ScrollContainer from "react-indiana-drag-scroll";
import MarketNewsItem from "./MarketNewsItem";
import { useTranslation } from "@/context/Translation";
import { LANGUAGE_TO_KEY } from "@/utils/statics";


function Spotlights() {

    // accessing translation data
    const { t } = useTranslation();

    // list of news state
    const [news, setNews] = useState([]);
    // page to fetch (used for pagination)
    // when clicking on load more button
    const [page, setPage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [count, setCount] = useState(0);


    useEffect(() => {
        // getting the user selected language
        let sl = localStorage.getItem('language');
        // updating news state array
        if(count==0 || page < (count/5)) {
            setIsLoading(true);
            getNews(page, 5, LANGUAGE_TO_KEY[sl])
            .then(res => {
                setCount(res.count);
                setNews(p => [...p, ...res.data]);
                setIsLoading(false);
            })
            .catch(err => console.log(err));
        }
    }, [page]);


    if(isLoading && page==0) return (
        <Container paddingBottom={"100px"}>
            <Text fontSize="xl" fontWeight="600">
                {t['today_market_news']}
            </Text>
            <ListOfDivs height={200} number={1} />
            <Text fontSize="xl" fontWeight="600" marginBottom="10px">
                {t['spotlights']}
            </Text>
            <ListOfDivs height={100} number={5} />
        </Container>
    )

    return (
        <Container paddingBottom={"100px"}>
            {/* Market News */}
            <ScrollContainer>
                <Container marginBottom="20px" marginTop="20px">
                    <Text fontSize="xl" fontWeight="600" marginBottom="10px">
                        {t['today_market_news']}
                    </Text>
                    <Flex gap={3}>
                        {news.slice(0, 5).map( (e, k) => (
                            <MarketNewsItem isLoading={isLoading} data={e} />
                        ))}
                    </Flex>
                </Container>
            </ScrollContainer>
            {/* Spotlights */}
            <Text fontSize="xl" fontWeight="600" marginBottom="10px">
                {t['spotlights']}
            </Text>
            <Flex direction="column" gap={2}>
                {news.map( (e, k) => (
                    <SpotlightItem data={e} />
                ))}
            </Flex>
            { page < (count/5) &&
                <Button 
                    size="lg" 
                    minW="full" 
                    backgroundColor="#2F4858" 
                    colorScheme='none' 
                    marginTop="20px" 
                    isLoading={isLoading}
                    onClick={() => setPage(p => p+1)}
                >
                    <Text color="#FFF" fontWeight="400">{t['load_more']}</Text>
                </Button>
            }
        </Container>
    );
}

export default Spotlights;