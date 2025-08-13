const express=require('express');
const bodyParser=require('body-parser');
const db=require('./db');
const studentRoute=require('./studentRoutes');
require('dotenv').config();
const app=express();
app.use(bodyParser.json());
app.use('/student', studentRoute);
const PORT=3000 || process.env.PORT;
app.listen(PORT, ()=>{
    console.log('Server is running ')
})