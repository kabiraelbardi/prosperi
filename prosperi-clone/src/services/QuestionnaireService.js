/**
 * This function is used to insert questionnaire data
 * with the corresponding user_id
 * @param {string} email : the email address of the person who passed the quiz
 * @param {object} questionnaireData : key-value pairs (question-answer) of the quiz
 * @returns response status
 */
export async function insertQuizData(email, questionnaireData, user_id) {
    const response = await fetch('/api/questionnaire', {
        method: 'POST',
        body: JSON.stringify({email, questionnaireData, user_id}),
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