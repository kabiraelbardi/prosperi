import { questionnaireDataV2_en as quizDataEn } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_fr as quizDataFr } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_ar as quizDataAr } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_es as quizDataEs } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_it as quizDataIt } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_nl as quizDataNl } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_de as quizDataDe } from "@/utils/data/quiz/questionnaireV2";
import { questionnaireDataV2_no as quizDataNo } from "@/utils/data/quiz/questionnaireV2";
import ContentManagement from "./ContentManagement";
import { useEffect, useState } from "react";
import QuizProgressBar from "./QuizProgressBar";
import StoppageManagement from "./stoppages/StoppageManagement";
import { useQuestionnaire } from "@/context/Questionnaire";
import { getCurrentLanguage } from "@/helpers/LanguageSwitcher";
import { ResponsiveLine } from '@nivo/line';


function QuizPage({gender}) {

    const [quizData, setQuizData] = useState(0);
    const [step, setStep] = useState(0);
    const [progress, setProgress] = useState(0);
    const nextStep = () => setStep(p=> p+1);
    const stepBack = () => { setStep(p=> p-1);  setProgress(p => p - 13.5); }
    // collecting usersAnswers
    const [userAnswers, setUserAnswers] = useState({});
    // questionnaire data
    const { data, setData } = useQuestionnaire();
    
    //adding local storage collected infos to the state
    //object so it will be stroed on database later (after email collection)
    useEffect(() => {
        //choosing the right language quiz
        switch(getCurrentLanguage()) {
            case "english": setQuizData(quizDataEn); break;
            case "french": setQuizData(quizDataFr); break;
            case "arabic": setQuizData(quizDataAr); break;
            case "spanish": setQuizData(quizDataEs); break;
            case "italian": setQuizData(quizDataIt); break;
            case "dutch": setQuizData(quizDataNl); break;
            case "deutsch": setQuizData(quizDataDe); break;
            case "norwegian": setQuizData(quizDataNo); break;
        }
        // setting local storage with user age & gender
        setUserAnswers(p => {
            const obj = p;
            obj['age'] = localStorage.getItem('visitor-gender');
            return obj;
        });
        setUserAnswers(p => {
            const obj = p;
            obj['gender'] = localStorage.getItem('visitor-age');
            return obj;
        });
    }, [])

    // next quiz question handler
    async function nextStepHandler(answerIndex) {
        // next step
        nextStep();
        // if child sent some data
        // we process it
        setProgress(p => p + 13.5);
        // pushing key value pair (one object)
        // key="question" & value="answer"
        const question = quizData[step].question;
        // if answer is an array of answers (multiple choices)
        let answer = null;
        if(Array.isArray(answerIndex)) {
            answer = [];
            for(let i=0; i<answerIndex.length; i++) {
                answer.push(quizData[step].possibleAnswers[i].text)
            }
        } else {
            answer   = quizData[step].possibleAnswers[answerIndex].text;
        }
        setUserAnswers(p => {
            const obj = p;
            obj[question] = answer;
            return obj;
        });

        setData(userAnswers);
    }
    
    return (
        <div style={{ 
            backgroundColor: "white"
        }}>
            {(quizData.length > step) && (
                quizData[step].isStoppage ? (
                    <>
                        {quizData[step].stoppageNumber%2==0 && quizData[step].stoppageNumber!=6 
                        && <QuizProgressBar step={step+1} progress={progress} stepBack={stepBack} />}
                        <StoppageManagement
                            gender={gender}
                            stopageNumber={quizData[step].stoppageNumber}
                            nextStepHandler={nextStep}
                            stepBack={stepBack}
                        />
                    </>
                    
                ) :  (
                    <>
                        <QuizProgressBar step={step+1} progress={progress} stepBack={stepBack} />
                        <ContentManagement
                            data={quizData[step]}
                            type={quizData[step].type}
                            gender={gender}
                            nextStepHandler={nextStepHandler}
                        />
                    </>
                )
            )}
        </div>
    );
}

export default QuizPage;