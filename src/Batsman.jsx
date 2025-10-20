import { useState } from "react";

export default function Batsman (){
    const [count , setCount]= useState(0)
const batsmanstyle ={
    border : "1px solid salmon",
    margin:"10px"
}
const run = () =>{
  const  newcount = count+1;
    setCount(newcount);
}
const [countsix , setCountsix] = useState(0)

const runsix =()=>{
    const ncount = countsix+6
    setCountsix(ncount);
}

return (
<div style={batsmanstyle}>
    <h3>batsman run {count} </h3>
    <button onClick={run}>run</button>
    <h3>batsman run 6{countsix}</h3>
    <button onClick={runsix}>run6</button>
</div>


)

}