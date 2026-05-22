// function reducer(state,action){
//     switch(action.type){
//         case "INC":
//             //state.count++        ---------------------------------------->we cannot directly increment it
//             let newState={
//                 count:state.count+1
//             }
//             return newState 
//             break 
//         case "DEC":
//             let newState={
//                 count:state.count-1
//             }
//             return newState
//     }

// }
// export default reducer


//----------------------------------------------------------------------------------------


// function reducer(state,action){
//     switch(action.type){
//         case "INC":
//             //state.count++        ---------------------------------------->we cannot directly increment it
//             return {
//                 count:state.count+1
        
//             }
            
//         case "DEC":
//             return {
//                 count:state.count-1
//             }

//          case "ADD":
//             return {
//                 count:state.count+action.payload
//             }

        
//          case "RESET":
//             return {
//                 count:0
//             }

//         default:
//             return state
//     }

// }
// export default reducer





function reducer(state,action){
    switch(action.type){
        case "ADD":
            //state.count++        ---------------------------------------->we cannot directly increment it
            return {
                arr:[
                   ...state.arr, 
                   action.payload
                ]
        
            }

        // --------------delete task--------------
        case "DELETE":
            let newDeleteArr = state.arr.filter((item, ind) => {
                return ind !== action.payload
            })

            return {
                arr: newDeleteArr
            }
            


        //---------------update task------------------------
         case "UPDATE":
            let newUpdateArr = [...state.arr]
            newUpdateArr[action.payload.index] = action.payload.text
            return {
                arr: newUpdateArr
            }


        default:
            return state
   
    }

}
export default reducer