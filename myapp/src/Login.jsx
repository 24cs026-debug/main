import React, { userState } from 'react'

const Login = () => {
  const[count,setcount]=useState(8)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setcount(count+1)}>add</button>
      <button onClick={()=>setcount(count-1)}>subtract</button>
    </div> 
 )
}

export default Login

