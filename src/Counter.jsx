export default function counter(){
  const counterStyle ={
    border: "2px solid yellow"
  }
  return(
    <div style={counterStyle}>
      <h3>count: </h3>
      <button>add</button>
    </div>
  )
}