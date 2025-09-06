import CraftingLearningExperience from "./CraftingLearningExperience";
import EmailCollection from "./EmailCollection";
import PILearningPlane from "./PILearningPlane";
import PIPotential from "./PIPotential";
import PIWaitingForYou from "./PIWaitingForYou";
import ReceiveEmails from "./ReceiveEmail";

function StoppageManagement(props) {
    
    const { stopageNumber, gender } = props;
    

    function goBackHandler() {
        props.stepBack();
    }  

    function nextStepHandler(answer) {
        // sending data to the parent
        props.nextStepHandler(answer);
    }

    switch(stopageNumber) {
        case 1:
            return (
                <PIPotential 
                    gender={gender} 
                    nextStepHandler={nextStepHandler}
                />
            )
        case 2:
            return (
                <PILearningPlane 
                    nextStepHandler={nextStepHandler}
                />
            )
        case 3:
            return (
                <CraftingLearningExperience 
                    nextStepHandler={nextStepHandler}
                />
            )
        case 4:
            return (
                <EmailCollection 
                    nextStepHandler={nextStepHandler}
                />
            )
        case 5:
            return (
                <ReceiveEmails 
                    nextStepHandler={nextStepHandler}
                    stepBack={goBackHandler}
                />
            )
    }

    return (
        <PIWaitingForYou 
            stepBack={goBackHandler}
        />
    )
}

export default StoppageManagement;