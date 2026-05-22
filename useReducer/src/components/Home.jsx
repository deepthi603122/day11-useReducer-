import React from 'react'

function Home() {

    let data=useContext(Mycontext)       //step(4)
  return (
    <div>
        <h1>Home</h1>
        <h1>{data}</h1>
        </div>
  )
}

export default Home