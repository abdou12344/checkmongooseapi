import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { addContact } from '../Redux/Actions';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
const AddContact=()=>{

    const [name,setName]=useState('')
    const[age,setAge]=useState(0)
    const [email,setEmail]=useState('')
        const dispatch=useDispatch()
    const navigate=useNavigate()
    return(
    <Form>
      <Form.Group className="mb-3" >
        <Form.Label>NAME</Form.Label>
        <Form.Control type="text" placeholder="Enter name" onChange={(e)=>setName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" >
        <Form.Label>AGE</Form.Label>
        <Form.Control type="number" placeholder="Enter age" onChange={(e)=>setAge(e.target.value)} />
      </Form.Group>
            <Form.Group className="mb-3" >
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>

      <Button onClick={(e)=>{e.preventDefault();dispatch(addContact({name,age,email},navigate))}} variant="primary" type="submit">
       ADD
      </Button>
    </Form>
    )
}
export default AddContact