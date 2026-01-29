import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getOne, UpdateContact } from '../Redux/Actions';
const EditCard=()=>{
     const dispatch=useDispatch()
     const {id}=useParams()
    useEffect(()=>{
        dispatch(getOne(id))

    },[dispatch,id])
    const contact=useSelector(state=>state.contact)

    const [name,setName]=useState(contact.name)
    const[age,setAge]=useState(contact.age)
    const [email,setEmail]=useState(contact.email)

    useEffect(()=>{
    setName(contact.name)
    setAge(contact.age)
    setEmail(contact.email)
    },[contact])
   
    const navigate=useNavigate()
    return(
    <Form>
      <Form.Group className="mb-3" >
        <Form.Label>NAME</Form.Label>
        <Form.Control value={name} type="text" placeholder="Enter name" onChange={(e)=>setName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>AGE</Form.Label>
        <Form.Control value={age}type="number" placeholder="Enter age" onChange={(e)=>setAge(e.target.value)} />
      </Form.Group>
            <Form.Group className="mb-3" >
        <Form.Label>Email address</Form.Label>
        <Form.Control  value={email}type="email" placeholder="Enter email" onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>

      <Button onClick={(e)=>{e.preventDefault();dispatch(UpdateContact(id,{name,age,email},navigate))}}variant="primary" type="submit">
       EDIT CONTACT
      </Button>
    </Form>
    )
}
export default EditCard