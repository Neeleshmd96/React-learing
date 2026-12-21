import React from 'react';
import ReactDOM from 'react-dom/client';

var element = React.createElement('div',{'id': 'layout'}, [
    React.createElement('div',{'id': 'header'}, [
        React.createElement('h1',{'id': 'title'}, 'Hello, React World!'),
        React.createElement('h2',{'id': 'subtitle'}, 'This is a subtitle.')
    ]),
    React.createElement('div',{'id': 'main'}, [
        React.createElement('p',{'id': 'paragraph'}, 'This is a paragraph new.'),
        React.createElement('ul',{'id': 'list'}, [
            React.createElement('li', {'id': 'item1'}, 'Item 1'),
            React.createElement('li', {'id': 'item2'}, 'Item 2'),
            React.createElement('li', {'id': 'item3'}, 'Item 3')
        ])
    ])
]);

var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);