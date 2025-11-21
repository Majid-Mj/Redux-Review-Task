import {createSlice} from "@reduxjs/toolkit"



export const TodoSlice = createSlice({
    name : "todos",
    initialState : {
        list : [],
    },

    reducers : {
        addtodo(state,action){
            state.list.push({
                id : Date.now(),
                text : action.payload
            })
        }
    }
})

export const {addtodo } = TodoSlice.actions;
export default TodoSlice.reducer;