import GridDesign from "./answers-designs/GridDesign";
import RowDesign from "./answers-designs/RowDesign";
import GridTwoOne from "./answers-designs/GridTwoOne";
import ImgFullHL from "./answers-designs/ImgFullHL";
import GridImgEnd from "./answers-designs/GridImgEnd";
import Rating from "./answers-designs/Rating";
import MultiSelect from "./answers-designs/MultiSelect";
import { TYPES } from "@/utils/data/quiz/questionnaireV2";
import GridDesignEmoji from "./answers-designs/GridDesignEmoji";

export default function ContentManagement(props) {
    
    const { type, data, gender } = props;

    function nextStepHandler(answer) {
        // sending data to the parent
        props.nextStepHandler(answer);
    }

    switch (type) {
        case TYPES.grid:
            return (
                <GridDesign 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.gridEmoji:
            return (
                <GridDesignEmoji 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.gridImgEnd:
            return (
                <GridImgEnd 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.gridTwoOne:
            return (
                <GridTwoOne 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.imgFullHeightLeft:
            return (
                <ImgFullHL 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.multiSelect:
            return (
                <MultiSelect 
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
        case TYPES.rating:
            return (
                <Rating
                    data={data} 
                    gender={gender}
                    nextStepHandler={nextStepHandler}
                /> 
            );
    }

    return (
        <RowDesign
            data={data} 
            gender={gender}
            nextStepHandler={nextStepHandler}
        /> 
    );
}