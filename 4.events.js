const EventEmitter = require('events');

const event = new EventEmitter();

// on() Method

// event.on('greet', () => {
//     console.log('Hello! Welcome to Node.js');
// });

// emit() Method
// event.emit('greet');




// -------------------------------------------------------------------------


// once() Method

// event.once('welcome', () => {
//     console.log('Welcome to Node.js');
// });

// event.emit('welcome');
// event.emit('welcome');
// event.emit('welcome');


// -------------------------------------------------------------------------

// removeListener() Method

// const greet = () => {
//     console.log('Hello!');
// };

// // Register Event
// event.on('greet', greet);

// // Remove Event Listener
// // Important Point: For removeListener(), we must provide the same function reference that we registered using event.on().
// event.removeListener('greet', greet);

// // Trigger Event
// event.emit('greet');


// -------------------------------------------------------------------------

// removeAllListeners() Method

// event.on('greet', () => {
//     console.log('Hello!');
// });

// event.on('greet', () => {
//     console.log('Welcome!');
// });

// // Remove all listeners
// event.removeAllListeners('greet');

// // Trigger Event
// event.emit('greet');


// removeListener(): When we want to remove a specific listener from an event, we pass its function reference as an argument.



// removeAllListeners(): When we want to remove all listeners registered under the same event name, we only pass the event name.


// -------------------------------------------------------------------------


// listenerCount() returns the total number of listeners registered under the same event name.

// event.on('greet', () => {
//     console.log('Hello!');
// });

// event.on('greet', () => {
//     console.log('Welcome!');
// });

// event.on('greet', () => {
//     console.log('Bye!');
// });

// console.log(event.listenerCount('greet'));  //3


// -------------------------------------------------------------------------

//  listeners() Method

// listeners() returns an array containing all the listener functions registered under the same event name that we pass as an argument.

// const greet = () => {
//     console.log('Hello!');
// };

// const welcome = () => {
//     console.log('Welcome!');
// };

// event.on('message', greet);
// event.on('message', welcome);

// console.log(event.listeners('message'));

// -------------------------------------------------------------------------



// Passing Arguments with emit()


// event.on('greet', (name) => {
//     console.log(`Hello ${name}`);
// });

// // Pass Argument
// event.emit('greet', 'Atruba');


// -------------------------------------------------------------------------



// Passing 2 Arguments with emit()

// event.on('greet', (name,dprt) => {
//     console.log(`Hello ${name} ${dprt}`);
// });

// // Pass Argument
// event.emit('greet', 'Atruba', 'CS');

// -------------------------------------------------------------------------


// Passing OBJ as an Arguments with emit()


// event.on('greet', (user) => {
//     console.log(`Hello ${user.name} ${user.dprt}`);
// });

// // Pass Argument
// event.emit('greet', { name: 'Atruba', dprt: 'CS' });



// -------------------------------------------------------------------------
