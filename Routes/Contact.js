const express=require('express')


const { addContact, getAll, getOne, deletee, updatee } = require('../Controllers/Contact')
const ContactRouter=express.Router()

ContactRouter.post('/addcontact',addContact)


ContactRouter.get('/getAll',getAll)


ContactRouter.get('/getOne/:id',getOne)

ContactRouter.delete('/delete/:id', deletee)

ContactRouter.put('/update/:id',updatee)














module.exports=ContactRouter