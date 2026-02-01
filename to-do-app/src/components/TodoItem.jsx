function TodoItem({todoname,duedate}){

  return (
  <div className="container ">
   <div className="row v-row">
     <div className="col-6">
      {todoname}
     </div>
    <div className="col-4">{duedate}</div>
    <div className="col-2"><button type="button" className="btn btn-danger v-button ">Delete</button>
</div>
</div>
</div>
  );
}

export default TodoItem; 