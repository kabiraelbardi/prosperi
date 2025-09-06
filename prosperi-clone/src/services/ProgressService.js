/**
 * This function is used to initialize a progress values for a new created active account
 * We give them => $1000 initial cash, 0 streak, ....etc.
 * @param {string} user_id: the id of user we just create an active account for 
 * @returns response status
 */
export async function setupProgress(user_id) {
    const response = await fetch('/api/progress', {
        method: 'POST',
        body: JSON.stringify({user_id}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}


/**
 * This function is used to initialize a progress values for a new created active account
 * We give them => $1000 initial cash, 0 streak, ....etc.
 * @param {string} user_id: the id of user we just create an active account for 
 * @returns response status
 */
export async function updateUserProgress(user_id, current_course, current_lesson, cashToAdd=1000, streakToAdd=0) {
    const response = await fetch('/api/progress', {
        method: 'PUT',
        body: JSON.stringify({user_id, cashToAdd, streakToAdd, current_course, current_lesson}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}


/**
 * This function is used to get User progress values like (cash, streak, currentCourse, currentLesson)
 * @param {string} user_id: the id of user we just create an active account for 
 * @returns response status
 */
export async function getProgressByUserID(user_id) {
    const response = await fetch(`/api/progress/${user_id}`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}


/**
 * This function is used to update the user cash:
 * Incerementing: we send positive number
 * Decrementing: we send negative number
 * @param {string} user_id: the id of user we just create an active account for 
 * @returns response status
 */
export async function updateUserCash(user_id, cash_to_add_reduce) {
    const response = await fetch(`/api/progress/${user_id}`, {
        method: 'POST',
        body: JSON.stringify({cash_to_add_reduce}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}

/**
 * This function is used to update the user next reward timestamp
 * @param {string} user_id: the id of user we just create an active account for
 * @param {number} next_reward_timestamp: the UNIX timestamp of the next reward
 * @returns response status
 */
export async function updateUserNextRewardTimeStamp(user_id, next_reward_timestamp) {
    const response = await fetch(`/api/progress/${user_id}`, {
        method: 'PUT',
        body: JSON.stringify({next_reward_timestamp}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}

/**
 * This function is used to update the user daily investment value
 * @param {string} user_id: the id of user we just create an active account for
 * @param {number} total_invested_today: the value of money invested today
 * @returns response status
 */
export async function updateUserDailyInvestment(user_id, total_invested_today) {
    const response = await fetch(`/api/progress/${user_id}`, {
        method: 'PUT',
        body: JSON.stringify({total_invested_today}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}

/**
 * This function is used to update the user daily investment value
 * @param {string} user_id: the id of user we just create an active account for
 * @param {number} total_invested_today: the value of money invested today
 * @returns response status
 */
export async function resetUserDailyInvestment(user_id, reset=true) {
    const response = await fetch(`/api/progress/${user_id}`, {
        method: 'PUT',
        body: JSON.stringify({reset}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}

/**
 * This function is used to update the user streak value
 * @param {string} user_id: the id of user we just create an active account for
 * @param {number} total_invested_today: the value of money invested today
 * @returns response status
 */
export async function updateUserStreak(user_id, streak=1) {
    const response = await fetch(`/api/progress/${user_id}`, {
        method: 'PUT',
        body: JSON.stringify({streak}),
        headers: {
            'Content-Type': "application/json"
        }
    });
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}