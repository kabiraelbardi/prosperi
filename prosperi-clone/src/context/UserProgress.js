import { getProgressByUserID, resetUserDailyInvestment, updateUserCash, updateUserNextRewardTimeStamp } from "@/services/ProgressService";
import { useSession } from "next-auth/react";

const { useContext, useEffect, createContext, useState, use } = require("react");

// Tracking 3 main variables using the context api
/**
 * availableCash: the amount of virtual money he has
 * currentStreak: the level of activeness on the plateform
 * courseLevel: the level of his course's learning
 */
const UserProgressContext = createContext({
    availableCash: 0,
    currentStreak: 0,
    courseLevel: {
        courseId: 0, // 1: Stocks, 2: Crypto, ...etc
        // finished lessons number
        lessonNumber: 0, // 1/4, 2/4, 3/4, ...etc
    },
    isRewardCollected: true,
    totalInvestedToday: 0,
})

// exporting the context provider
export const UserProgressProvider = ({children}) => {

    // available cash state data
    const [availableCash, setAvailableCash] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [totalInvestedToday, setTotalInvestedToday] = useState(0);
    const [courseLevel, setCourseLevel] = useState({
        courseId: 1,
        lessonNumber: 3,
    });
    // index to know if $1000 reward is collected or not yet
    const [isRewardCollected, setIsRewardCollected] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    // getting session data
    const { data: session, status }  = useSession();

    // sync the states with the database real vals
    useEffect(() => {
        if(session) {
            let user_id = session.user.name.split('|')[0];
            getProgressByUserID(user_id)
            .then(res => {
                // setting states values from database
                setAvailableCash(res.data.cash.toFixed(2));
                setCurrentStreak(res.data.streak);
                setCourseLevel({
                    courseId: res.data.current_course,
                    lessonNumber: res.data.current_lesson
                });
                setTotalInvestedToday(res.data.total_invested_today)
                // see if next reward is collected or not yet
                if(Date.now() >= res.data.next_reward_timestamp) {
                    // reward not collected for today
                    setIsRewardCollected(false);
                    // a new day means new total to invest
                    // we reset db total_invested_today column to 0
                    resetUserDailyInvestment(user_id)
                    .then(res => {
                        console.log(res);
                        // update streak context value locally
                        // until next context update
                        setTotalInvestedToday(0);
                        // loading finished, ready to go !!
                        setIsLoading(false);
                    })
                    .catch(err => console.log(err));
                } else {
                    // loading finished, ready to go !!
                    setIsLoading(false);
                }
            })
            .catch(err => {
                console.log(err);
            });
        }
        // cleanup callback
        return () => {}
    }, [session]);


    // Updating the next reward value for midnight
    // of the next date !
    function updateNextReward() {
        // preparing next day midnight Date (unix)
        let next_time_stamp = new Date();
        next_time_stamp = next_time_stamp.setHours(24, 0, 0, 0);
        // updating the user next time stamp
        updateUserNextRewardTimeStamp(session.user.name.split('|')[0], next_time_stamp)
        .then(res => console.log(res))
        .catch(err => console.log(err));
        // updating the user cash on Database
        updateUserCash(session.user.name.split('|')[0], 1000)
        .then(res => { 
            console.log(res);
            // if db changes succeed we update locally
            // until next context refresh
            setAvailableCash(p => +p + 1000);
            setIsRewardCollected(true);
        })
        .catch(err => console.log(err));
    }

    return (
        <UserProgressContext.Provider value={
            {
                availableCash,
                setAvailableCash, 
                currentStreak,
                setCurrentStreak,
                courseLevel,
                setCourseLevel,
                totalInvestedToday,
                setTotalInvestedToday,
                isRewardCollected,
                setIsRewardCollected,
                updateNextReward,
                isLoading
            }
        }>
            {children}
        </UserProgressContext.Provider>
    )
}

// exporting the context manipulator hook
export const useUserProgress = _ => useContext(UserProgressContext);