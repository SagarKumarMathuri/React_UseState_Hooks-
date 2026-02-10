import { useState } from 'react';
import './App.css';

function App() {
  const [car, setCar] = useState({
    brand: 'Ferrari',
    model: 'Roma',
    year: '2023',
    color: 'red',
  });

  const changeColor = () => {
    setCar((prev) => {
      return { ...prev, color: 'bule' };
    });
  };

  return (
    <>
      <h1>My {car.brand}</h1>
      <h2>
        it is a {car.color} {car.model} from {car.year}
        <button onClick={changeColor}>Blue</button>
      </h2>
    </>
  );
}

export default App;
