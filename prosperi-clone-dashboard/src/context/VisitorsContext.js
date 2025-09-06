import queryVisitorsByChannel from "@/hooks/react-query/VisitorsRQ";

const { createContext, useState, useContext } = require("react");

// this context will contains the questions & answers
// done by a user passing the quiz
const VisitorsContext = createContext();

// this context will contains data of answers
// until user give us his email
// if not the context get destroyed
// and no persistence will be done in tha database layer
export const VisitorsProvider = ({children}) => {
    
    // query visitors by channel
    const { isLoading, data, isError, error } = queryVisitorsByChannel();

    return (
        <VisitorsContext.Provider value={{
            isLoading,
            data,
            isError,
            error
        }}>
            {children}
        </VisitorsContext.Provider>
    )
}

export const useVisitors = _ => useContext(VisitorsContext);