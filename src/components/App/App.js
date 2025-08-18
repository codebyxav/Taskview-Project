import './App.css';
import Header from '../Header/Header';
import Form from '../Form/Form';
import Tasks from '../Tasks/Tasks';
import { useEffect, useState } from 'react';

function App() {

  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('taskList')) || []);
  const [single, setSingle] = useState({});
  const [ind, setInd] = useState(0);

  useEffect(() => {
    localStorage.setItem("taskList", JSON.stringify(tasks));
  },[tasks]);

  return (
    <div className="App">
      <div className="container">
        <main>

          <Header />

          <Form tasks={tasks} setTasks={setTasks} single={single} setSingle={setSingle} ind={ind} setInd={setInd} />

          <Tasks tasks={tasks} setTasks={setTasks} single={single} setSingle={setSingle} ind={ind} setInd={setInd} />

        </main>
      </div>
    </div>
  );
}

export default App;
