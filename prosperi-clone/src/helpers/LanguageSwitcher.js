/**
 * This function update the language on the local storage
 * @param {string} language 
 */
export function switchLanguage(language) {
    localStorage.setItem('language', language);
}


/**
 * This function get the language from the local storage
 */
export function getCurrentLanguage() {
    // check local storage value by key
    const value = localStorage.getItem('language');
    // if key not found return default value
    if(value == null) return 'english';
    // else return the value
    return value;
}