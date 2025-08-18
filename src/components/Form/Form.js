import './Form.css';

export default function Form() {
  return (
    <div className='form-container'>
        <form>
            <input type="text" name="" id="" placeholder='Add Task' maxLength={25}/>
            <button>Add</button>
        </form>
    </div>
  )
}
