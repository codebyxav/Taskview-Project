import './App.css';
import Header from '../Header/Header';
import Form from '../Form/Form';
import Tasks from '../Tasks/Tasks';
import { useState } from 'react';

function App() {

  const [tasks, setTasks] = useState([]);
  const [single, setSingle] = useState({});
  const [ind, setInd] = useState(0);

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
