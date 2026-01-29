const express=require('express')
const ConnectDB = require('./config/ConnectDB')
const ContactRouter = require('./Routes/Contact')
const app=express()
const port=5000 
app.use(express.json())
ConnectDB()
app.use('/contact',ContactRouter)











app.listen(port,console.log(`Server is running at ${port}`))