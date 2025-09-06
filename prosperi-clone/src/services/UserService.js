/**
 * This function creates an active account for a user
 * @param {string} email 
 * @param {string} username 
 * @param {string} password 
 * @returns response status
 */
export async function createUser(email, is_news_letter_active, active=false, username="", password="", is_active=false, is_news_active=false) {
    const response = await fetch('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({email, username, password, is_active, is_news_active, is_news_letter_active, active}),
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
 * This function updates is_news_active column (upsell on account creation)
 * @param {string} email
 * @returns response status
 */
export async function updateUserIsNewsActive(email, is_news_active=true) {
    const response = await fetch('/api/auth/signup', {
        method: 'PUT',
        body: JSON.stringify({email, is_news_active}),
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
 * This function checks if an email already exist on the database or not!
 * (used for form validation)
 * @param {string} email 
 * @returns response status
 */
export async function checkEmailExists(email) {
    const response = await fetch('/api/auth/emailexist', {
        method: 'POST',
        body: JSON.stringify({email: email}),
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
 * This function checks if an email already exist on an active account !
 * (used for form validation)
 * @param {string} email 
 * @returns response status
 */
export async function checkActiveAccountExists(email) {
    const response = await fetch('/api/auth/activeaccountexist', {
        method: 'POST',
        body: JSON.stringify({email: email}),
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
 * This function checks if it's subcribed to news !
 * @param {string} email 
 * @returns response status
 */
export async function checkIsNewsSub(email) {
    const response = await fetch('/api/auth/isNewsSub', {
        method: 'POST',
        body: JSON.stringify({email: email}),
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