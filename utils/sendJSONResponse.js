export const sendJSONResponse = (res, statusCode, payload) => {
    res.setHeader('Content-Type', 'application/json') //set the 'Content-Type' header to 'application/json'
    res.statusCode = statusCode //set the status code to the provided statusCode
    res.end(JSON.stringify(payload)) //end the response and send the data back as a JSON string in the response body
}


/*
If you wanted to allow everyone to access this API from any origin, you could add the following header to the response:
res.setHeader('Access-Control-Allow-Origin', '*');
This header tells the browser that it can allow requests from any origin (the '*' wildcard means all origins). This is useful for APIs that are meant to be publicly accessible, but be cautious when using this in production environments, as it can have security implications.
res.setHeader('Access-Control-Allow_Methods', 'GET'); //specifies the GET method as an allowed HTTP method for cross-origin requests

*/