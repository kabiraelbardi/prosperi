import HeaderFull from "@/components/layouts/HeaderFull";
import StartQuizPage from "@/components/selling-page/StartQuizPage";

function StartQuiz() {
    return (
        <div style={{
            zIndex: "1000",
            backgroundColor: "#fff"
        }}>
            <HeaderFull/>
            <StartQuizPage/>
        </div>
    );
}

export default StartQuiz;