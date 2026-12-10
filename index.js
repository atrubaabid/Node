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

















