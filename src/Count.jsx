import { useState } from "react"

export default function  Count (){
    const [count ,setCount]  = useState(0)

    const handleclick =()=>{
const newcunt = count +1
        setCount(newcunt)
    }
    const countstyle = {
        color : 'red',
        margin : '10px',
        border: "1px solid salmon"

    }
    return (
        <div style={countstyle}>
            <h3>
                count click : {count}
            </h3>
            <button onClick={handleclick}>add count</button>
        </div>
    )
}