import { useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.css'
import './App.css';

function App() {
  const kursy = ["Programowanie w C#", "Angular dla początkujących", "Kurs Django"]

  const name = useRef(null);
  const course = useRef(null);

  const submitAction = (e) => {
    e.preventDefault()
    console.log(name.current.value)
    console.log(kursy[course.current.value - 1]??"Nieprawidłowy numer kursu")
  }

  return <main>
    <h2>Liczba kursów: {kursy.length}</h2>
    <ol>
      {kursy.map((kurs) => <li key={kurs}>{kurs}</li>)}
    </ol>
    <form onSubmit={submitAction}>
      <div className="form-group">
        <label htmlFor="name">Imię i nazwisko:</label>
        <input type="text" className="form-control" id="name" ref={name} />
      </div>
      <div className="form-group">
        <label htmlFor="course">Numer kursu:</label>
        <input type="number" className="form-control" id="course" min="1" ref={course} />
      </div>
      <button type='submit' className="btn btn-success">Zapisz do kursu</button>
    </form>
  </main>
}

export default App;
