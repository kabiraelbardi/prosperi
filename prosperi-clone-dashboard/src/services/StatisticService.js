/**
 * This function is used to get Dashboard stats
 * @returns response status
 */
export async function getDashboardStats() {
    const response = await fetch(`/api/statistics`);
    // getting the response as object
    const data = await response.json();
    // checking if it's OK status
    if(!response.ok) {
        throw new Error(data.message || 'Something went wrong!');
    }
    // returning data if it's OK
    return data;
}