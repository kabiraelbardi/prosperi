/**
 * This function is used to get All users in database
 * @returns response status
 */
export async function getAllUsers() {
    const response = await fetch(`/api/users`);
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
 * This function is used to get All active users in database
 * @returns response status
 */
export async function getAllActiveUsers() {
    const response = await fetch(`/api/users/active`);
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
 * This function is used to get All inactive users in database
 * @returns response status
 */
export async function getAllInactiveUsers() {
    const response = await fetch(`/api/users/inactive`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}