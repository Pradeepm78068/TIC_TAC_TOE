import { useState } from "react";
import "./App.css";

function Square({ value, onClick }) {

  return (<button className="square" onClick={onClick} >{value} </button>);
}
function App() {
  const [ticboard, setBoard] = useState(Array(9).fill(null));
  const [flag, setflag] = useState(true);
  const handlesubmit = (value) => {
    if(ticboard[value])return;
    const tempboard = [...ticboard];
    tempboard[value] = flag ? 'X' : 'O';
    setflag(!flag);
    setBoard(tempboard);
    setTimeout(() => {
      if(tempboard[0] && tempboard[0] == tempboard[1] && tempboard[1] == tempboard[2]){
        alert(tempboard[0] +" Wins");restart();
      }else
      if(tempboard[0] && tempboard[0] == tempboard[3] && tempboard[3] == tempboard[6]){
        alert(tempboard[0] +" Wins");restart();
      }else
      if(tempboard[2] && tempboard[2] == tempboard[5] && tempboard[2] == tempboard[8]){
        alert(tempboard[2] +" Wins");restart();
      }else
      if(tempboard[1] && tempboard[1] == tempboard[4] && tempboard[4] == tempboard[7]){
        alert(tempboard[1] +" Wins");restart();
      }else
      if(tempboard[3] && tempboard[3] == tempboard[4] && tempboard[4] == tempboard[5]){
        alert(tempboard[3] +" Wins");restart();
      }else
      if(tempboard[6] && tempboard[6] == tempboard[7] && tempboard[7] == tempboard[8]){
        alert(tempboard[6] +" Wins");restart();
      }else
      if(tempboard[2] && tempboard[2] == tempboard[4] && tempboard[4] == tempboard[6]){
        alert(tempboard[2] +" Wins");restart();
      }else
      if(tempboard[0] && tempboard[4] == tempboard[0] && tempboard[4] == tempboard[8]){
        alert(tempboard[0] +" Wins");restart();
      }else
      if(tempboard[0] && tempboard[1] && tempboard[2] && tempboard[3]&&tempboard[4] && tempboard[5] && tempboard[6] && tempboard[7] && tempboard[8]){
        alert("Draw");restart();
      }
      
    }, 100);
  }
  const restart = () => {
    setBoard(Array(9).fill(null));
    setflag(true);
  }
  return (
    <div className="container">
      <h1 className="glowing-text-animated">Tic Tac Toe</h1>
   
      <div className="glowing-text ">{flag?"X":"O"}plays</div>
    <div className="board">
      {ticboard.map((val, idx) => (
        <Square value={val} onClick={() => handlesubmit(idx)} />
      ))}

    </div>
      <br />
      <br />
  
      <button onClick={restart}>Restart</button>
      </div>
  );
}
export default App;
