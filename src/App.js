import './App.css';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';
import Mahsulot from './components/Mahsulot';
import Student from './components/Student';
import { useState } from 'react';

function App() {

  const [count, setCount] = useState(0);

  const [matn, setMatn] = useState("Assalomu alaykum");

  const matn1 = () => {
    setMatn(matn === "Assalomu alaykum" ? "Xush kelibsiz!" : "Assalomu alaykum");
  }

  const [likes, setLikes] = useState(0);

  const [inpt, setInpt] = useState("");

  const chiqar = () => {
    const input = document.getElementById('input').value;
    setInpt(inpt === '' ? `Salom ${input}!` : '');
  }

  const [mode, setMode] = useState('White');

  const dark = () => {
    if (mode === 'White') {
      document.getElementById('App').style.backgroundColor = 'black';
      document.getElementById('App').style.color = 'white';
      setMode('Dark');
    } else {
      document.getElementById('App').style.backgroundColor = 'white';
      document.getElementById('App').style.color = 'black';
      setMode('White');
    }
  }

  return (
    <div id='App' className="App">
      <Header />
      <Content />
      <Mahsulot name="Olma" price="5000" />
      <Mahsulot name="Banan" price="7000" />
      <Mahsulot name="Nok" price="6000" />
      <Mahsulot name="Anor" price="8000" />
      <Mahsulot name="Uzum" price="9000" />
      <Student name="Ali" age="20" chat="1" />
      <Student name="Vali" age="22" chat="2" />
      <Student name="Guli" age="19" chat="3" />
      <Student name="Soli" age="21" chat="4" />
      <Student name="Nodir" age="23" chat="5" />
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <p>{matn}</p>
      <button onClick={matn1}>Matnni o'zgartir</button>
      <p>Like: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>Like</button>
      <input type="text" id='input' placeholder="Ismingizni kiriting" />
      <button onClick={chiqar}>Salomlashish</button>
      <p>{inpt}</p>
      <button onClick={dark}>Dark</button>
      <img src="https://cdn-imgix.headout.com/media/images/c9db3cea62133b6a6bb70597326b4a34-388-dubai-img-worlds-of-adventure-tickets-01.jpg?auto=format&w=1222.3999999999999&h=687.6&q=90&ar=16%3A9&crop=faces&fit=crop" alt="Placeholder" />
      <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/d9/fa/1b/lost-valley.jpg?w=1400&h=800&s=1" alt="Placeholder" />
      <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/bb/a3/97/predator-ride-in-the.jpg?w=1400&h=800&s=1" alt="Placeholder" />
      <Footer />
    </div>
  );
}

export default App;
