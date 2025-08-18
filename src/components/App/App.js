import './App.css';
import Header from '../Header/Header';
import Form from '../Form/Form';
import Tasks from '../Tasks/Tasks';

function App() {
  return (
    <div className="App">
      <div className="container">
        <main>

          <Header />

          <Form />

          <Tasks />

        </main>
      </div>
    </div>
  );
}

export default App;
