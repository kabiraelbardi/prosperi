/**
 * This function is used to get All users submited quizes in database
 * @returns response status
 */
export async function getAllQuizes() {
    const response = await fetch(`/api/quiz`);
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
 * This function is used to get a specific user submited quizes in database
 * @param: user_id: string
 * @returns response status
 */
export async function getOneQuize(user_id) {
    const response = await fetch(`/api/quiz/${user_id}`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}