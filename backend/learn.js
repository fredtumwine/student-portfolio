
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const cors = require('cors');

dotenv.config();

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("database connnected")
})