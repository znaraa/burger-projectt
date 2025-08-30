import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Burger from './components/burgerbuild/burger';
import Burgercontrol from './components/burgercontrol/control';
import Ordered from './pages/ordered'; // Assuming you have an Ordered component
import DeliveryPage from './pages/delivery'; // Importing DeliveryPage component

function App() {
  const [meat, setMeat] = React.useState(0); 
  const [cheese, setCheese] = React.useState(0);
  const [lettuce, setLettuce] = React.useState(0);
  const [tomato, setTomato] = React.useState(0);

  const ingredientsPrice = {
    meat: 1.5,
    cheese: 0.5,
    lettuce: 0.3,
    tomato: 0.4
  };
  const basePrice = 2.0;
  const calculatePrice = () => {
    const totalPrice = basePrice +
      (meat * ingredientsPrice.meat) +
      (cheese * ingredientsPrice.cheese) +
      (lettuce * ingredientsPrice.lettuce) +
      (tomato * ingredientsPrice.tomato);
    return totalPrice.toFixed(1);
  };

  const addMeat = () => setMeat(meat + 1);
  const addCheese = () => setCheese(cheese + 1);
  const addLettuce = () => setLettuce(lettuce + 1);
  const addTomato = () => setTomato(tomato + 1);

  const removeMeat = () => setMeat(meat > 0 ? meat - 1 : 0);
  const removeCheese = () => setCheese(cheese > 0 ? cheese - 1 : 0);
  const removeLettuce = () => setLettuce(lettuce > 0 ? lettuce - 1 : 0);
  const removeTomato = () => setTomato(tomato > 0 ? tomato - 1 : 0);

  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
        <h1>Burger Builder</h1>
        <p>Build your own delicious burger!</p>
      </header>
      <Routes>
        <Route path="/" element={
      <main>
        <section className="burger-builder">
          <Burger meat={meat} cheese={cheese} lettuce={lettuce} tomato={tomato}/>
        </section>
        <section className="controls">
          <Burgercontrol 
            meat={meat}
            cheese={cheese} 
            lettuce={lettuce} 
            tomato={tomato}
            addMeat={addMeat}
            addCheese={addCheese}
            addLettuce={addLettuce}
            addTomato={addTomato}
            removeMeat={removeMeat}
            removeCheese={removeCheese}
            removeLettuce={removeLettuce}
            removeTomato={removeTomato}
            ingredientsPrice={ingredientsPrice}
            calculatePrice={calculatePrice}
          />
        </section>
        <section className="price">
          <h2>Total Price: ${calculatePrice()}</h2>
        </section>
      </main>
        } />
        <Route path="/ordered" element={<Ordered />} />
        <Route path="/delivery" element={<DeliveryPage />} />
      </Routes>
      <footer>
        <p>&copy; 2025 Burger Builder</p>
      </footer>
    </div>
    </BrowserRouter>
  );
}

export default App;
