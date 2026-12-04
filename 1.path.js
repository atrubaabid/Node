// 9.1 Path Module

// **Special Node.js Constants**

// console.log(__filename);  // D:\2. ATRUBA\Node.js\index.js
// console.log(__dirname);      // D:\2. ATRUBA\Node.js





// **Path Module Features**

const path = require('path');
let currentFilePath = __filename;

// 1.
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
// console.log(path.sep);   // ->  \
