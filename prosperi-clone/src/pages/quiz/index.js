import QuizPage from "@/components/questionnaire-v2/QuizPage";
import { useEffect } from "react";
import { useState } from "react";

function Quiz() {

    const [gender, setGender] = useState("male");

    useEffect(() => {
        setGender(localStorage.getItem('visitor-gender'));
    }, [])


    return (
        <QuizPage gender={gender} />
    );
}

export default Quiz;