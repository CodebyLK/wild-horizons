import http from 'node:http'
import { getDataFromDB } from './database/db.js' //import the getData function from the db.js file
import { sendJSONResponse } from './utils/sendJSONResponse.js' //import the sendJSONResponse function from the sendJSONResponse.js file
import { getDataByPathParams } from './utils/getDataByPathParams.js' //import the getDataByPathParams function from the getDatabyPathParams.js file
import { getDataByQueryParams } from './utils/getDataByQueryParams.js' //import the getDataByQueryParams function from the getDatabyQueryParams.js file

/*
Challenge:
Create utility function to send JSON responses from the server. This function should take in the response object, a status code, and a payload (the data to be sent back to the client). The function should set the appropriate headers, status code, and send the data back as a JSON string in the response body.
*/

const PORT = 3000 //define the port number that the server will listen on

const server = http.createServer(async (req, res) => { //callback function that runs when a request is made to the server
    console.log(req.url) //log the URL of the request to the console
    
    const destinations = await getDataFromDB() //store the data in a const 'destinations' variable

    const urlObj = new URL(req.url, `http://${req.headers.host}`) //create a new URL object from the request URL and the host header    

    const queryObj = Object.fromEntries(urlObj.searchParams) //get the search parameters from the URL object

    if (urlObj.pathname === '/api' && req.method === 'GET') { //check if the request URL is '/api' and the HTTP method is GET  
        let filteredDestinations = getDataByQueryParams(destinations, queryObj) //initialize a variable to hold the filtered data, starting with the full dataset

        console.log(queryObj) //log the search parameters to the console

        sendJSONResponse(res, 200, filteredDestinations) //send the data back as a JSON string in the response body


    } else if (req.url.startsWith('/api/country/') && req.method === 'GET') { //check if the request URL starts with '/api/country/' and the HTTP method is GET
        const country = req.url.split('/').pop() //get the country from the URL by splitting the URL string on the slashes ('/) and accessing the appropriate index
        const filteredDestinations = getDataByPathParams(destinations, 'country', country)
        sendJSONResponse(res, 200, filteredDestinations) //send the filtered data back as a JSON string in the response body
    }
    
    else if (req.url.startsWith('/api/continent/') && req.method === 'GET') { //check if the request URL starts with '/api/continent/' and the HTTP method is GET
        
        const continent = req.url.split('/').pop() //get the continent from the URL by splitting the URL string on the slashes ('/) and accessing the appropriate index
        const filteredDestinations = getDataByPathParams(destinations, 'continent', continent)
         //filter the destinations array to include only items from the specified continent
        sendJSONResponse(res, 200, filteredDestinations) //send the filtered data back as a JSON string in the response body
    }
    
    else { //if the request URL is not '/api' or the HTTP method is not GET, send a 404 response
        res.setHeader('Content-Type', 'application/json') //set the Content-Type header to 'application/json' to indicate that the response body will be in JSON format
        sendJSONResponse(res, 404, () => ({ 
            error: "Not found", 
            message: "The requested resource does not exist." 
        })) //end the response and send a 'Not Found' message in the response body    
    }
})
server.listen(PORT, () => console.log(`Server is running on port: ${PORT}...`)); //start the server and listen on port 3000, log a message when the server is ready