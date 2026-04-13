export const getDataByQueryParams = (data, queryObj) => {
    const { continent, country, is_open_to_public } = queryObj; //destructure the query parameters from the query object

    if (continent) { //if the continent query parameter is present, filter the data by continent
        data = data.filter((destination) => 
            destination.continent.toLowerCase() === continent.toLowerCase()
    )
    }
    if (country) { //if the country query parameter is present, filter the data by country
        data = data.filter((destination) => 
            destination.country.toLowerCase() === country.toLowerCase()
    )
    }
    if (is_open_to_public) { //if the is_open_to_public query parameter is present, filter the data by this property
        data = data.filter(destination => 
            {
                return destination.is_open_to_public === JSON.parse(is_open_to_public) //parse the string value of is_open_to_public to a boolean before comparing it to the destination's is_open_to_public property
            }
        )
    }
    return data; //return the filtered data
};