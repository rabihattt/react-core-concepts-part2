
import './App.css'
import Count from './Count'
import Batsman from './Batsman'
function App() {
  function handeler(){
    alert('hello world');
  }

  const handeler3 = (num)=>{
   num = num+5;
    alert(num);
  }
const handeler2 = () =>{
  alert('hello world3')
}
  return (
    <>

      <h1>Vite + React</h1>
      <Count></Count>
      <Batsman></Batsman>

      <button onClick={handeler}>click here</button>
      <button onClick={function part(){
        alert('hello world2')
      }}>click me 2</button>
      <button onClick={handeler2}>click me 3</button>
      <button onClick={()=>{
      handeler3(5)
      }}>click me 4</button>

    </>
  )
}

export default App
