import { useState } from 'react';
import './App.css';

function App() {
  const [toDos, setToDos] = useState([]);
  const [toDo, setToDo] = useState('');


  function dlt(indexToDelete) {
    const updatedTodos = toDos.filter((_, i) => i !== indexToDelete);
    setToDos(updatedTodos);
  }

  return (
    <div className='appcontent'>
      <div className='app'>
        <h1>To Do App</h1>

        <div>
          <input
            value={toDo}
            onChange={(e) => setToDo(e.target.value)}
            placeholder='Add List'
          />
          <button
            onClick={() => {
              if (toDo.trim()) {
                setToDos([...toDos, toDo]);
                //setToDo('');
              }
            }}
          >
            Add
          </button>
        </div>

        <br />

        <div className='todo'>
          {toDos.map((value, index) => {
            return (
              <div className='list' key={index}>
                <div className='todos'>
                  <input type='checkbox' />
                  <p>{value}</p>
                  <button className='butt' onClick={() => dlt(index)}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;

