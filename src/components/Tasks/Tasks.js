import './Tasks.css';
import Card from '../Card/Card';

export default function Tasks() {
  return (
    <div className='task-list'>

        <div>
            <h2>Tasks</h2>
            <span>
                <p>0</p>
            </span>
            <button>Clear List</button>
        </div>

        <div className='task'>
          <ul>
            <Card />
          </ul>
        </div>

    </div>
  )
}
