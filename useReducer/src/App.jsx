// import { useState } from 'react'
// import './App.css'
// import {useReducer} from "react"
// import reducer from './components/reducers/countReducer'


// function App() {
//   //const[count,setcount]=useState(0)
//   const[state,dispatch]=useReducer(reducer,{count:0})
 
    
//   return (
//     <div>
//       {/* <button onClick={()=>setcount(count+1)}>+</button>
//       <h1>{count}</h1>
//       <button onClick={()=>setcount(count-1)}>-</button> */}
//       <button onClick={()=>dispatch({type:"INC"})}>+</button>
//       <h1>{state.count}</h1>
//       <button onClick={()=>dispatch({type:"DEC"})}>-</button>
//       <button onClick={()=>dispatch({type:"ADD", payload:20})}>add</button>
//       <button onClick={()=>dispatch({type:"RESET"})}>reset</button>     
     
     
//     </div>
//   )
// }

// export default App




import { useState } from 'react'
import './App.css'
import {useReducer} from "react"
import reducer from './components/reducers/countReducer'


function App() {
  
  const[text,setText]=useState("")
  const [updateIndex, setUpdateIndex] = useState(-1)
  
  
  const[state,dispatch]=useReducer(reducer,{arr:[
    "I am watching movie",
    "i will play tennis tomorrow",
    "i am living in hyderabad"
  ]})


  
  
  //------------add task---------------------
  function addTask(e){
    e.preventDefault()
    dispatch({type:"ADD", payload:text})
  }


   //---------------deleting task---------------
  function deleteTask(index) {
     dispatch({type: "DELETE", payload: index})

  }
  
  //----------------edit task---------------
  function editTask(index){
    setUpdateIndex(index)
    setText(state.arr[index])

}

  //-----------updating task------------------------
  function updateTask(e) {
       e.preventDefault()
    if (text.trim() == "") {
      alert("plzz enter task")
      return
    }

    dispatch({type: "UPDATE",payload: {
        index: updateIndex,
        text: text
      }
    })
    setText("")
    setUpdateIndex(-1)

  }




  //___________________________________step1________________________________
   let result=state.arr.map((item,ind)=>{
   return(
        <li key={ind}>
          {item}

          <button onClick={()=>deleteTask(ind)}>Delete</button>
          <button onClick={()=>editTask(ind)}>Edit</button>
        </li>
   )
   })
  //___________________________________________________________________________
    
  return (
    <div>
    
      





    {
    updateIndex == -1 ?

  <form onSubmit={addTask}>
    <input
      type="text"
      value={text}
      onChange={(e)=>setText(e.target.value)}
    />
    <button>Add</button>
  </form>

  :

  <form onSubmit={updateTask}>
    <input
      type="text"
      value={text}
      onChange={(e)=>setText(e.target.value)}
    />
    <button>Update</button>
  </form>
}


        
        
      {result}
     
    </div>
  )
}

export default App
