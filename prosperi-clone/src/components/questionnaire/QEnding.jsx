import { CircularProgressbar as CP, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

import { Card, CircularProgress, Container, HStack, Text } from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuestionnaire } from '@/context/Questionnaire';

const analyzes = [
    "Analyzing your current financial situation",
    "Analyzing your goals",
    "Selecting relevant mentors",
    "Checking mentors availability",
    "Picking the best materials and Insights",
    "Planning your program"
];

var counter = 0;

function QEnding({answers}) {

    const [isDone, setIsDone] = useState(Array(7).fill(false)); 
    const [percentage, setPercentage] = useState(0);
    // accessing the questionnaire context
    const { data, setData } = useQuestionnaire();
    const router = useRouter();

    useEffect(() => {
        let interval;
        if(percentage === 100) {
            router.push("/auth/email", null, { shallow: true });
        } else {
            interval = setInterval(() => { 
                if(percentage >= 80) {
                    setPercentage(p => p + 10);
                } else {
                    setPercentage(p => p + 20);
                }
                setIsDone(p => {
                    const tab = p;
                    tab[counter] = true;
                    return tab;
                });
                counter++;
            }, 1000);
        }
        
        //Clearing the interval
        return () => { clearInterval(interval); }

    }, [percentage]);


    // storing users data into a context
    // to save it into the database if the user
    // gives us his email!
    // else we destroy the context
    useEffect(()=> {
        setData(answers);
    }, [])

    return (
        <Container textAlign="center" paddingTop="30px">
            <div style={{ height: 150, display: "flex", justifyContent: "center" }}>
                <CP value={percentage} text={`${percentage}%`} styles={ buildStyles({ pathColor: "#1884FF", textColor: "#1884FF", pathTransitionDuration: 0.15 }) } />
            </div>
            <br />
            <Text fontWeight="600" fontSize="2xl">Analyzing your income growth potential</Text>
            <br />
            <Card 
                display="flex" 
                direction="column" 
                gap={3} 
                padding="20px" 
                borderRadius="15px" 
                variant="elevated" 
                filter="drop-shadow(0mm 2mm 2mm grey)"
            >
            {analyzes.map((e, k) => (
                <HStack key={k} gap={3}>
                    {!isDone[k+1]? <CircularProgress size="6" isIndeterminate color='#1884FF' /> : <CheckCircleIcon boxSize={5} color="#1884FF" />}
                    <Text fontWeight="600" fontSize="lg">{e}</Text>
                </HStack>
            ))}
            </Card>
        </Container>
    );
}

export default QEnding;