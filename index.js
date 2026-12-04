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


// **Special Node.js Constants**

// console.log(__filename);  // D:\2. ATRUBA\Node.js\index.js
// console.log(__dirname);      // D:\2. ATRUBA\Node.js





// **Path Module Features**

const path = require('path');

// 1.

let currentFilePath = __filename;

// let res = path.parse(currentFilePath);
// console.log(res);

// 2.
// console.log(path.join('folder-name', 'second-folder', 'file-name', 'app.js'));  //folder-name\second-folder\file-name\app.js

// 3.
// console.log(path.resolve('folder','subFolder', 'index.js'));

// 4.
// console.log(path.extname(currentFilePath));  // .js
// console.log(path.extname('image.png'));  // .png
// console.log(path.extname('style.css'));  // .css
// console.log(path.extname('index.html')); // .html

// 5.
// console.log(path.basename(currentFilePath));
// console.log(path.basename('D:/projects/index.html'));
// console.log(path.basename('D:/projects/index.css'));
// // If you want to remove the file extension.
// console.log(path.basename('D:/projects/index.css' , '.css'));

// 6.
// console.log(path.dirname(currentFilePath));
// console.log(path.dirname('D:/projects/index.js'));

// 7.
console.log(path.sep);   // ->  \















