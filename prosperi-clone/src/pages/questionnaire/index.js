import HeaderFull from "@/components/layouts/HeaderFull";
import QuestionnairePage from "@/components/questionnaire/QuestionnairePage";

function Questionnaire() {
    return (
        <div style={{
            zIndex: "1000",
            backgroundColor: "#fff"
        }}>
            <HeaderFull />
            <QuestionnairePage/>
        </div>
    );
}

export default Questionnaire;