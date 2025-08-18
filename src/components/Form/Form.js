import { useState } from 'react';
import './Form.css';

export default function Form({ tasks, setTasks, single, setSingle, ind, setInd }) {

  function changeValue(e) {
    setSingle({...single, text: e.target.value })
  }

  function submitTask(e) {
    e.preventDefault();
    
    if (single.id) {
      const newArr = [...tasks];
      const date = new Date();

      const info = {
        id: Math.round(Math.random() * 1000),
        text: e.target.task.value,
        time: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`
      }


      newArr.splice(ind, 1, info);
      console.log(newArr);
      setTasks([...newArr]);
      setSingle({});
      setInd('');
      e.target.task.value = '';
    } else {
      const date = new Date();

      const info = {
        id: Math.round(Math.random() * 1000),
        text: e.target.task.value,
        time: `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`
      }

      setTasks([...tasks, info]);
      e.target.task.value = '';
      setSingle({});
    }

    
  }

  return (
    <div className='form-container'>
        <form onSubmit={submitTask}>
            <input type="text" 
            name="task" id="task" 
            placeholder='Add Task'
             maxLength={25} 
             autoComplete="off" 
             value={single.text || ''}
             onChange={(e) => changeValue(e)}
             />
            <button type='submit'>{single.id ? "Update" : "Add"}</button>
        </form>
    </div>
  )
}
