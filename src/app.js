const express = require('express');

const app = express();

app.use('/test', (req, res) => {
    res.send('This is a test route')
})

app.use('/about', (req,res) => {
    res.send('Abount us page')
})

app.use('/contact', (req,res) => {
    res.send('COntact us page')
})

app.use( (req, res) => {
    res.send('Hello World')
})

app.listen(3000, () => {
    console.log('Server is running on prot 3000')
} )
