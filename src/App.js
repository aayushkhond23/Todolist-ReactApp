import logo from './logo.svg';
import './App.css';
import { useState } from "react";

function App() {
   let [todolist,setToolist] = useState([])
  

  let saveToDoList = (event) => {

    
       let toname = event.target.toname.value;

       if(!todolist.includes(toname)){

        let finalToDoList = [...todolist,toname];
        setToolist(finalToDoList);
       }
       else{
       alert("ToDo List already exists");
      
      }

    event.preventDefault();
   
  }

  let list = todolist.map((value,index) => {
    return (
        <ToDOListItem value={value} key={index} indexNumber={index} todolist={todolist}
        setToolist={setToolist}
        />
    )
  })
    
  return (
    <div className="App">
      <h1>ToDo Lists</h1>
      <form onSubmit ={saveToDoList}>
<input type="text" name='toname'/> <button>Save</button>   
  </form>
<div className='outerDiv'>
  <ul>
    {list}
    </ul>
</div>
    </div>
  );
}

export default App;

function ToDOListItem({value,indexNumber,todolist,setToolist}){
  let deleteRow = () => {
    let newToDoList = todolist.filter((value,index) => index !== indexNumber);
    setToolist(newToDoList);
  }
  return(
    <li> {value} <span onClick={deleteRow}>&times;</span></li>
  )
    
}