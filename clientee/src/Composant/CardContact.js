import Card from 'react-bootstrap/Card';
import {Button} from "react-bootstrap"
import {Link} from "react-router-dom"
import { DeleteContact } from '../Redux/Actions';
import {useDispatch} from "react-redux"
const CardContact=({el})=>{
  const dispatch=useDispatch()
    return(
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{el.age}</Card.Subtitle>
        <Card.Text>
       {el.email}
        </Card.Text>
        <Card.Link as={Link} to={`/EditCard/${el._id}`} href="#">Edit Contact</Card.Link>
      <Button onClick={()=>dispatch(DeleteContact(el._id))} variant="danger"> delete contact</Button>
      </Card.Body>
    </Card>
    )
}
export default CardContact