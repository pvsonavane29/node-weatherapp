const express = require('express');
const path = require('path');
const app = express();
const hbs = require('hbs');
const request = require('request')
const forecast = require('./utils/forecast')
const geocode = require('./utils/geocode')

// Define paths for Express config
const viewsPath = path.join(__dirname, '../templates/views');
const partialsPath = path.join(__dirname, '../templates/partials');

// Setup handlebars engine and views location
hbs.registerPartials(partialsPath); 

app.set('view engine', 'hbs');
app.set('views', viewsPath);
// Setup static directory to serve  
const publicDirectoryPath = path.join(__dirname, '../public');
console.log(publicDirectoryPath);
app.use(express.static(publicDirectoryPath));

app.get('', (req, res) => {
   res.render('index', {
       title: 'Weather App',
       name: 'Priyanka'
   });
})


app.get('/help', (req, res) => {
    res.render('help', {
        title: 'Help Page',
        name: 'Priyanka Sonavane'
    });
}); 


app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Page',
        name: 'Priyanka Sonavane'
    });
});

app.get('/weather', (req, res) => {
    if(!req.query.address){
        return res.send({
            error: 'You must provide an address'
        });
    }           
    console.log(req.query.address);
    geocode(req.query.address, (error, { latitude, longitude }) => {
    //console.log('Error:', error)
    console.log('Data:', { latitude, longitude })
    forecast(latitude, longitude, (error, data1) => {
        //console.log('Error:', error)
        console.log('Data:', data1)
        res.send({
        forecast: data1,
        location: 'Boston',
        address: req.query.address
    })
    })  
    })
    
});

// Use regex routes to avoid path-to-regexp parameter-name errors.
app.get(/^\/help\/.*$/, (req, res) => {
    res.render('404page', {
        title: '404',
        text: 'Help article not found'
    });
});

app.get(/.*/, (req, res) => {
    res.render('404page', {
        title: '404',
        text: 'Page not found'
    });
});



app.listen(3000, () => {
    console.log('Server is up on port 3000')
});