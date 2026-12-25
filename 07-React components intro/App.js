import ReactDOM from 'react-dom/client';

function Header({ number1, number2 }) {
  return (
    <div className="header">
      <h1>React App</h1>
      <p>React is a JavaScript library for building user interfaces.</p>
      <p>number1: {number1}</p>
      <p>number2: {number2}</p>
      <p>sum: {number1 + number2}</p>
    </div>
  );
}

const Footer = () => (
  <div id='footer'>
    <h1>Footer</h1>
  </div>
);

function Main() {
  const number1 = 10;
  const number2 = 20;
  return (
    <div className="main">
      <Header number1={number1} number2={number2} />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Main />);