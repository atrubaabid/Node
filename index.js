// 4. Node.js vs Browser JavaScript


// IN BROWSER
// console.log(window);
// console.log(document);
// console.log(globalThis);





// IN Node.JS
// global.console.log("Atruba");
// global.console.log(globalThis);
// globalThis.console.log("Atruba");
// globalThis.console.log(module);
// globalThis.console.log(globalThis.process);   // equavalent to   ->  globalThis.console.log(window.document); 
// globalThis.console.log(process);   // equavalent to   ->  globalThis.console.log(document); 
// console.log(globalThis.global);





// ===================================================================================================================================================================


// # 8. Named Exports and Default Exports


// const math = require('./math');
// console.log(math.add2(2, 3));
// console.log(math.myname);



// ===================================================================================================================================================================



// const fs = require('fs');

// // 1. Write File
// fs.writeFile('student.txt', 'Hello Node.js!', (err) => {
//     if (err) throw err;
//     console.log('File created successfully!');

//     // 2. Read File
//     fs.readFile('student.txt', 'utf8', (err, data) => {
//         if (err) throw err;
//         console.log('File Data:', data);

//         // 3. Append File
//         fs.appendFile('student.txt', '\nLearning File System.', (err) => {
//             if (err) throw err;
//             console.log('Data appended successfully!');

//             // 4. Rename File
//             fs.rename('student.txt', 'newStudent.txt', (err) => {
//                 if (err) throw err;
//                 console.log('File renamed successfully!');

//                 // 5. Delete File
//                 // fs.unlink('newStudent.txt', (err) => {
//                 //     if (err) throw err;
//                 //     console.log('File deleted successfully!');
//                 // });
//             });
//         });
//     });
// });



// ===================================================================================================================================================================


// Event Challenge

// const EventEmitter = require('events');
// const event = new EventEmitter();

// let eventTrigger = {
//     userLogin: 0,
//     userLogOut: 0,
//     userUpdate: 0,
//     userPurchase: 0,
// }

// event.on("user-login", (name) => {
//     eventTrigger.userLogin++
//     console.log(`${name} log in`);
// })

// event.on("user-logout", (name) => {
//     eventTrigger.userLogOut++
//     console.log(`${name} log out`);
// })


// event.on("user-update", (name, updatedItem) => {
//     eventTrigger.userUpdate++
//     console.log(`${name} updated their ${updatedItem}`);
// })


// event.on("user-purchase", (name, purchasedProd) => {
//     eventTrigger.userPurchase++
//     console.log(`${name} purchased ${purchasedProd}`);
// })

// event.on('summary', ()=>{
//     console.log(eventTrigger);

// })



// event.emit('user-login', 'Atruba')
// event.emit('user-logout', 'Atruba')
// event.emit('user-update', 'Atruba', 'email')
// event.emit('user-purchase', 'Atruba', 'MMP')
// event.emit('summary')



// Event Challenge ------------------------ VALUE UPDATE

// const eventEmitter = require('events');
// const event = new eventEmitter()
// const fs = require('fs')

// let eventTrigger = {
//     userLogin: 0,
//     userLogOut: 0,
//     userUpdated: 0,
//     userPurchase: 0,
// }

// // Read-File
// if (fs.existsSync('eventData.json')) {
//     eventTrigger = JSON.parse(fs.readFileSync('eventData.json', 'utf-8'))
// }

// // Write-file function to call on every event
// let saveEventData = () => {
//     fs.writeFileSync('eventData.json', JSON.stringify(eventTrigger, null, 2))
// }

// // event 1
// event.on("user-login", (name) => {
//     eventTrigger.userLogin++
//     saveEventData()
//     console.log(`${name} log in`);
// })

// // event 2
// event.on("user-logout", (name) => {
//     eventTrigger.userLogOut++
//     saveEventData()
//     console.log(`${name} log out`);
// })

// // event 3
// event.on("user-update", (name, updatedItem) => {
//     eventTrigger.userUpdated++
//     saveEventData()
//     console.log(`${name} updated their ${updatedItem}`);
// })

// // event 4
// event.on("user-purchase", (name, purchasedProd) => {
//     eventTrigger.userPurchase++
//     saveEventData()
//     console.log(`${name} purchased ${purchasedProd}`);
// })

// //summery
// event.on('summary', () => {
//     console.log(eventTrigger);

// })


// event.emit('user-login', 'Atruba')
// event.emit('user-logout', 'Atruba')
// event.emit('user-update', 'Atruba', 'email')
// event.emit('user-purchase', 'Atruba', 'MMP')
// //summery
// event.emit('summary')




// --------------------------------------------------------------------------------------------------------------------------------



// console.log("Task 1");

// function secondTask() {
//     let start = Date.now();
//     while (Date.now() - start < 3000) {
//         console.log(Date.now() - start);

//     }
//     console.log("Task 2");
// }

// secondTask();

// console.log("Task 3");


















