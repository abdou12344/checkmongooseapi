import { GETALL, GETONE } from "./TypeActions"

const initialState={
    contacts:[],
    contact:{}

}
const Reducer=(state=initialState,action)=>{
    switch (action.type) {
        case GETALL:return{...state,contacts:action.payload}
        case GETONE:return{...state,contact:action.payload}
       
    
        default:return state
           
    }

}
export default Reducer