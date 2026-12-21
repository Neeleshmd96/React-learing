import ReactDOM from 'react-dom/client';

var element = (<div id="main">
    <div id='header'>
        <h1>React App</h1>
        <p>React is a JavaScript library for building user interfaces. </p>
        <p> JSX allows you to write HTML-like syntax in your JavaScript code. </p>
    </div>
    <div id='footer'>
        <h1>Footer</h1>
    </div>
</div>
);

var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);