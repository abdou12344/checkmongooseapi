
const Contact = require('../Models/Contact')

exports.addContact=async(req,res)=>{
    try {
        const found= await Contact.findOne({email:req.body.email})
        if (found) {
           return  res.status(400).send({msg:'email exists'})
        }
        const newContact=  new Contact(req.body)
       await newContact.save()
        res.status(200).send({msg:'contact added', newContact})
    } catch (error) {
        res.status(500).send(error)
    }
}
 exports.getOne=async(req,res)=>{
     try {
         const{id}=req.params
         const contact= await Contact.findById(id)
          res.status(200).send({msg:'contact est',contact})
     } catch (error) {
         res.status(500).send(error)
     }
 }

 exports.deletee=async(req,res)=>{
     try {
         const{id}=req.params
         await Contact.findByIdAndDelete(id)
          res.status(200).send({msg:'contact deleted'})
     } catch (error) {
           res.status(500).send(error)
     }
 }

 exports.updatee=async(req,res)=>{
    try {
        const{id}=req.params
        await Contact.findByIdAndUpdate(id,{$set:req.body})
        res.status(200).send({msg:'contact updated'})
    } catch (error) {
         res.status(500).send(error)
    }
}

exports.getAll=async(req,res)=>{
    try {
         contacts= await Contact.find()
         res.status(200).send({msg:'la liste est',contacts})
    } catch (error) {
         res.status(500).send(error)
    }
}