require('dotenv').config({quiet:true})
const express = require('express');
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
    res.send('This twitter account is disabled.')
})


app.get('/login',(req,res)=>{
    res.send('<h1>This is the login page. Please provide all your data here.</h1>')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})