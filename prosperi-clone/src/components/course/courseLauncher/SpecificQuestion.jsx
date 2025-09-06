import { QUESTION_TYPES } from "@/utils/statics";
import GapFill from "../question-types/GapFill";
import Radio from "../question-types/Radio";
import SingleMedia from "../question-types/SingleMedia";
import TrueFalse from "../question-types/TrueFalse";

function SpecificQuestion(props) {

    const {questionType, data, previousMistake } = props;

    function singleMediaSelected(answerText) {
        props.singleAnswerSelected(answerText);
    }

   
    /**
     * Returning the coressponding Question design
     * Depending on the type of the question !
     */
    switch(questionType) {
        case QUESTION_TYPES.BOOLEAN: return <TrueFalse data={data} previousMistake={previousMistake}/>;
        case QUESTION_TYPES.GAP_FILL: return <GapFill data={data} previousMistake={previousMistake}/>;
        case QUESTION_TYPES.SINGLE_MEDIA: return <SingleMedia data={data} singleMediaSelected={singleMediaSelected} previousMistake={previousMistake}/>;
        case QUESTION_TYPES.SINGLE_TEXT: return <Radio data={data}  singleMediaSelected={singleMediaSelected} previousMistake={previousMistake}/>;
        default: return <h1>Question Type {questionType} not found !</h1>;
    }

}

export default SpecificQuestion;