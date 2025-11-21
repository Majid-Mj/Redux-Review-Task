import { useState } from "react";
import {useDispatch , useSelector} from "react-redux"
import { addtodo } from "./TodoSlice";



export default function Input(){
    const dispatch = useDispatch();
    const todos = useSelector((state) => state.todos.list)

    const [text , setText] = useState("")

    const HAndleInput =() =>{
        dispatch(addtodo(text))
        setText("")
    }

    return(
        <div>
            <input
             value={text}
             placeholder="enter a text"
             onChange={(e) =>setText(e.target.value)}
            />

            <button onClick={HAndleInput}>Send</button>
        </div>
    )
}