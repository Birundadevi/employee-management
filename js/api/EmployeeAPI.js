export function fetchEmployees() {
    console.log("fetching..");
    return $.ajax({
        url: 'https://jsonplaceholder.typicode.com/users',
        method: 'GET'
    });
}