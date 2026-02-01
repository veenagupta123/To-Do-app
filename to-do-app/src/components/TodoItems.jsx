import TodoItem from "./TodoItem";
import styles from './TodoItems.module.css';
const TodoItems=({todoItems})=>{
    return(
     <div className={styles.itemsContainer}>
      {
        todoItems.map((item)=>{
          return <TodoItem todoname={item.name} duedate={item.duedate}/>
        }
        )
      }
    </div>
    );  
};
export default TodoItems;