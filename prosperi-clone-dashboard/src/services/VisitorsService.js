/**
 * This function is used to get affiliate partener infos
 * @returns response status
 */
export async function getVisitorsByChannel() {
    const response = await fetch(`/api/visitors`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}
