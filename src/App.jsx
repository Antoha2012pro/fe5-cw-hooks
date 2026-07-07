import React, { useEffect, useState } from "react";
import "./App.css";
import { useToggle } from "./shared/hooks/useToggle";

const App = () => {
  const [count, setCount] = useState(0); // [] - це коллаж, у useState воно очікує тільки 2 значення, перше це змінна та друга це функція для редагування змінною та називається зі слова setCount (count це приклад)
  // const [змінна, функція для редагування змінної] useState(дефолтне значення)

  const [checkboxValue, handleCheckboxValue] = useToggle(true);

  // const handleIncrementCount = () = {

  // }

  // const handleDecrement = () = {

  // }

  // Слідкує за зміннами у масиву залежностей та якщо є змінна то використовується колбек
  // useEffect(callback, Arrayу (масив залежностей)) 

  // Коли пустий масив - useEffect відпрацьовує один раз при монтуванні компонента
  useEffect(() => {
    document.title = `Кількість: ${count}`;
  }, []) // У масив залежностей можно кидати змінни які будуть змінюватись, та коли вони зміняться, колбек запрацює (якщо хоч одна змінна змінюєится то це теж буде рахуватись)
  return <div>
    <p>Моє число - {count}</p>
    <button onClick={() => setCount(value + 1)}>Increment</button>
    {/* АБО 
    <button onClick={() => setCount(value => value + 1)}>Increment</button> */}
  </div>;
};

export default App;
