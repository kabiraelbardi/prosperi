import { Tabs, TabPanels, Tab, TabPanel, Text, Box } from '@chakra-ui/react';
import PerformanceItem1 from "./PerformanceItem1";
import PerformanceItem2 from "./PerformanceItem2";
import { HStack, Flex } from "@chakra-ui/react";
import { BsDot } from 'react-icons/bs';
import { useState } from "react";
import { useUserProgress } from '@/context/UserProgress';
import ListOfDivs from '@/components/shared/skeletons/ListOfDivs';
import { useTranslation } from '@/context/Translation';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import "swiper/css/pagination";
import "swiper/css/free-mode";
import "swiper/css/zoom";
// import required modules
import { FreeMode, Pagination, Zoom } from "swiper";

function PerformanceOverview() {
    
    // accessing translation data
    const { t } = useTranslation();

    const [index, setIndex] = useState(0);
    const [fill1, setFill1] = useState("#2F4858");
    const [fill2, setFill2] = useState("gray");

    // getting context loading state
    const { isLoading } = useUserProgress();

    function dotsFillHandler(i) {
        if(i == 0) {
            setIndex(0);
            setFill1("#2F4858");
            setFill2("gray")
        } else {
            setIndex(1);
            setFill2("#2F4858");
            setFill1("gray")
        }
    }

    if(isLoading) return (
        <Box height="280px">
            <Text fontSize="xl" fontWeight="600">
                {t['performance_overview']}
            </Text>
            <ListOfDivs number={1} height="200" />
        </Box>
    );

    return (
        <Box>
            <Text fontSize="xl" fontWeight="600" margin={"20px"}>
                {t['performance_overview']}
            </Text>
            <Flex direction="column" alignItems="center" marginTop="20px">
            <Swiper
                style={{width: "95%", paddingBottom: "20px"}}
                spaceBetween={30}
                slidesPerView={1}
                pagination={{
                    clickable: true,
                }}
                modules={[Pagination]}
            >
                <SwiperSlide>
                    <PerformanceItem1/>
                </SwiperSlide>
                <SwiperSlide>
                    <PerformanceItem2/>
                </SwiperSlide>
                <br />
            </Swiper>
            </Flex>
            
        </Box>
    );
}

export default PerformanceOverview;