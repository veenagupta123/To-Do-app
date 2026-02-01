
 import Appname from './components/Appname.jsx';
 import AddTodo from './components/AddTodo.jsx';
import './style.css';
import TodoItems from './components/TodoItems.jsx';


function App() {
  
const todoItems=[{
  name:"Buy Milk",
  duedate:"4/10/25"
},
{
  name:"Go to College",
  duedate:"4/10/25"
},
{
  name:"Attend Meeting",
  duedate:"5/10/25"
},
{
  name:"Pay Rent",
  duedate:"6/10/25"
}]
  return <center className='todo-container'>
    <Appname/>
    <AddTodo/>
    <TodoItems todoItems={todoItems}/>
   
  </center>

  
    
}

export default App;
