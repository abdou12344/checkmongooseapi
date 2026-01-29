
import { GETALL, GETONE } from "./TypeActions"
import axios from "axios"

export const getAll=()=>async(dispatch)=>{
try {
    const res=await axios.get('/contact/getAll')
    dispatch({
        type:GETALL,
        payload:res.data.contacts
    })
} catch (error) {
    console.log(error)
}
}


export const getOne=(id)=>async(dispatch)=>{
    try {
        const res =await axios.get(`/contact/getone/${id}`)
         dispatch({
            type:GETONE,
            payload:res.data.contact
         })
    } catch (error) {
        console.log(error)
    }
}

export const addContact=(newContact,navigate)=>async(dispatch)=>{

    try {
        await axios.post('/contact/addcontact',newContact)
        dispatch(getAll())
        navigate('/ListContact')
    } catch (error) {
        console.log(error)
    }
}

export const UpdateContact=(id,upCon,navigate)=>async(dispatch)=>{
    try {
        await axios.put(`/contact/update/${id}`,upCon)
        dispatch(getAll())
        navigate('/ListContact')
    } catch (error) {
        console.log(error)
    }
}


export const DeleteContact=(id)=>async(dispatch)=>{
    try {
        await axios.delete(`/contact/delete/${id}`)
        dispatch(getAll())
    } catch (error) {
        console.log(error)
    }
}