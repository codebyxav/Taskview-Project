import './Tasks.css';
import Card from '../Card/Card';

export default function Tasks({ tasks, setTasks, single, setSingle, setInd }) {

  function deleteTask(id) {
    const newList = tasks.filter((todo) => todo.id !== id);
    setTasks(newList);
  }

  function editTask(id) {
    const newsingle = tasks.find((todo, index) => {
      if (todo.id === id) {
        setInd(index);
        return todo;
      }
    } );
    setSingle(newsingle);
  }


  return (
    <div className='task-list'>

        <div>
            <h2>Tasks</h2>
            <span>
                <p>{tasks.length}</p>
            </span>
            <button onClick={() => { setTasks([]) }}>Clear List</button>
        </div>

        <div className='task'>
          <ul>
            {
              tasks.map((todo, index) => {
                return (
                  <Card text={todo.text} time={todo.time} key={todo.id} cardid={todo.id} deletetask={deleteTask} edittask={editTask}/>
                )
              })
            }
          </ul>
        </div>

    </div>
  )
}
