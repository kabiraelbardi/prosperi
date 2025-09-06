/**
 * This function is used to get All collected emails (leads)
 * @returns response status
 */
export async function getAllEmails() {
    const response = await fetch(`/api/leads`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}