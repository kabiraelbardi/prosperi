import { Container, Flex, HStack, Icon, Image, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { format } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { useTranslation } from "@/context/Translation";
import { useUserProgress } from "@/context/UserProgress";

const css = `
  .my-selected:not([disabled]) { 
    
  }
  .my-selected:hover:not([disabled]) { 
    background-color: none
  } 
  .my-today { 
    font-weight: bold;
    font-size: 140%; 
    color: white;
    font-weight: bold;
    background-color: orange;
  }
  .custom-head { color: red }
`;

function CurrentStreak(props) {

    // accessing translation data
    const { t } = useTranslation();
    const { totalInvestedToday } = useUserProgress();
    const { show } = props;
    const [selected, setSelected] = useState(new Date());

    return (
        show && 
        <Container
            display="flex" 
            flexDirection="column" 
            gap="15px" 
            maxW="lg"
            padding="20px" 
            zIndex="1000"
            position="fixed"
            backgroundColor="#FFF" 
            // filter="drop-shadow(0mm 10mm 30mm grey)"
            borderRadius="0px 0px 8px 8px"
        >
            {/* Current Streak */}
            <HStack border="1px solid #ddd" borderRadius="8px" padding="15px">
                <Image src="https://app.Investor Academy.academy/static/media/fire_icon.6db00b83794388715985e3319ef6e254.svg" width="32px" height="32px" />
                <Text fontSize="lg" fontWeight="600">
                    {t['current_streak']}:
                </Text>
                <Text fontSize="lg" fontWeight="400">{t['day']} 1</Text>
            </HStack>

            {/* Calendar */}
            <style>{css}</style>
            <DayPicker
                style={{
                    display: "flex",
                    justifyContent: "center",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    margin: "0px",
                }}
                styles={{
                    caption: {
                        fontSize: "80%"
                    },
                    head: {
                        color: "#2F4858"
                    }
                }}
                mode="single"
                selected={selected}
                onSelect={setSelected}
                // footer={footer}
                modifiersClassNames={{
                    selected: 'my-selected',
                    today: 'my-today'
                }}
                modifiersStyles={{
                    disabled: { fontSize: '75%' }
                }}
            />

            {/* Daily Goal */}
            <Flex background="linear-gradient(90deg, rgba(47,72,80,1) 32%, rgba(47,72,80,0.7343312324929971) 64%, rgba(47,72,80,0.6278886554621849) 86%)" textColor="white" borderRadius="8px" justifyContent="space-between">
                <Text padding="15px" fontSize="sm" fontWeight="400">
                    {t['just']} <u style={{textDecoration: "underline 3px solid orange"}}> {t['invest']} ${(5000 - totalInvestedToday).toFixed(2)} </u> <br/>{t['tmst']}
                </Text>
                <Text fontWeight="400" sx={{ fontSize: "smaller"}} backgroundColor="#ff9900" padding="5px" borderRadius="3px 8px 3px 3px" align="right" height="30px">
                    {t['daily_goal']}
                </Text>
            </Flex>
        </Container>
    );
}

export default CurrentStreak;