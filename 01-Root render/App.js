// var paragraph = React.createElement('p',{id: 'paragraph'}, 'Hello, React World!');

// var root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(paragraph);

// var element = React.createElement(React.Fragment, {}, [
//     React.createElement('h1', {id: 'title'}, 'Hello, React World!'),
//     React.createElement('h2', {id: 'subtitle'}, 'This is a subtitle.')]);


var element = React.createElement('div',{'id': 'layout'}, [
    React.createElement('div',{'id': 'header'}, [
        React.createElement('h1',{'id': 'title'}, 'Hello, React World!'),
        React.createElement('h2',{'id': 'subtitle'}, 'This is a subtitle.')
    ]),
    React.createElement('div',{'id': 'main'}, [
        React.createElement('p',{'id': 'paragraph'}, 'This is a paragraph.'),
        React.createElement('ul',{'id': 'list'}, [
            React.createElement('li', {'id': 'item1'}, 'Item 1'),
            React.createElement('li', {'id': 'item2'}, 'Item 2'),
            React.createElement('li', {'id': 'item3'}, 'Item 3')
        ])
    ])
]);

var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);