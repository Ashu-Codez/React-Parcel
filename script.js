import React from 'react';
import ReactDom from 'react-dom/client';

const parent = React.createElement(
	'div',
	{ id: 'parent' },
	React.createElement(
		'div',
		{ id: 'child1' },
		React.createElement('h1', { className: 'heading' }, 'Ashuto'),
		React.createElement('h1', { className: 'heading' }, 'Hello, world!')
	),
	React.createElement(
		'div',
		{ id: 'child2' },
		React.createElement('h1', { className: 'heading' }, 'Hello, world!'),
		React.createElement('h1', { className: 'heading' }, 'Hello, world!')
	)
);

// this is why jsx made to not write this much complicated code
console.log(parent);
const root = ReactDom.createRoot(document.getElementById('root'));
root.render(parent);
