const { createContext, useState, useContext } = require("react");

// this context will contains the questions & answers
// done by a user passing the quiz
const QuestionnaireContext = createContext();

// this context will contains data of answers
// until user give us his email
// if not the context get destroyed
// and no persistence will be done in tha database layer
export const QuestionnaireProvider = ({children}) => {

    const [data, setData] = useState([]);

    return (
        <QuestionnaireContext.Provider value={{data, setData}}>
            {children}
        </QuestionnaireContext.Provider>
    )
}

export const useQuestionnaire = _ => useContext(QuestionnaireContext);