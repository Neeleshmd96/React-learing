import ReactDOM from 'react-dom/client';

var number1 = 10;
var number2 = 20;

var header = (<div id='header'>
    <h1>React App</h1>
    <p>React is a JavaScript library for building user interfaces. </p>
    <b>The value of number1 is: {number1}</b>
    <b>The value of number2 is: {number2}</b>   
    <b>The sum of number1 and number2 is: {number1 + number2}</b>
    <p> JSX allows you to write HTML-like syntax in your JavaScript code. </p>
</div>
);

var footer = (<div id='footer'>
    <h1>Footer</h1>
</div>
);

var main = (<div id="main">
    {header}
    {footer}
</div>
);

var root = ReactDOM.createRoot(document.getElementById('root'));

root.render(main);
