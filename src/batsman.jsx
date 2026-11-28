import { useState } from "react"

export default function batsman(){
  const [runs, setRuns]= useState(0);
  const handSingale = () =>{
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  }
const handSix = () =>{
    const updateRuns = runs + 6;
    setRuns(updateRuns);
}
const handFour = () =>{
    const updateRuns = runs + 4;
    setRuns(updateRuns);
}

return(
  <div>
    <h3>playe: bangla batsman</h3>
    {
      runs >50 && <p>your Score: 50</p>
    }
    <h1>Score: {runs}</h1>
    <button onClick={handSingale}>Singale</button>
    <button onClick={handFour}>Four</button>
    <button onClick={handSix}>Six</button>
  </div>
)
}