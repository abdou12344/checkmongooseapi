import { useEffect } from "react"
import { getAll } from "../Redux/Actions"
import {useDispatch, useSelector}from "react-redux"
import CardContact from "./CardContact"


const ListContact=()=>{
    const dispatch=useDispatch()



  useEffect(()=>{
    dispatch(getAll())

  },[dispatch])
  
  const contacts=useSelector(state=>state.contacts)



    return(
        <div>
           {contacts.map((el)=><CardContact key={el._id} el={el}/>)}
        </div>
    )
}
export default ListContact