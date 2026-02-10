const request = require('request')
const forecast = (latitude, longitude, callback) => {
    const url = `http://api.weatherstack.com/current?access_key=e84129bc20b99e3b1452c36379b4e3ff&query=${latitude},${longitude}`

    request({ url, json: true }, (error, response) => {
        console.log("==",response)
        if (error) {
            callback('Unable to connect to weather service!', undefined)        
        }else if (response.error) {
            callback('Unable to find location', undefined)
        }else {
            callback(undefined, {
                temperature: response.current.temperature,
                feelslike: response.current.feelslike,
                weather_descriptions: response.current.weather_descriptions[0],
                location: response.location.name
            })
        }
    })      

}

module.exports = forecast; 