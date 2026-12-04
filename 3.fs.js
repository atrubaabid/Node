//  9.2 fs Module (File System)
const path = require('path')
const fs = require('fs');
const fileName = 'test.txt';
const filePath = path.join(__dirname , fileName)
// console.log(filePath);

// 1. Create – fs.writeFileSync()
// let createFile = fs.writeFileSync(filePath, 'Hello World, Now we play with Node 2', 'utf8');
// console.log(createFile);

// 2. Read – fs.readFileSync()
// const readFile = fs.readFileSync(filePath , 'utf-8');
// console.log(readFile);

//if you dont want to use utf-8 then use tostring() method.
// const readFile = fs.readFileSync(filePath);
// console.log(readFile.toString());


// 3. Update – fs.appendFileSync()
// let updateFile = fs.appendFileSync(filePath, '\n and its methods');
// console.log(updateFile);


// 4. Delete – fs.unlinkSync()
// let deleteFile = fs.unlinkSync(filePath);
// console.log(deleteFile);


// 5. Rename – fs.renameSync()
// you can make path like that OR
// let renamefilePath = path.join(__dirname, 'home2.txt')
// let renameFile = fs.renameSync(filePath, renamefilePath);
// console.log(renameFile);

// can do this also
// let renameFile = fs.renameSync(filePath, 'updated.txt');
// console.log(renameFile);


// 6. Create Folder – fs.mkdirSync()
// let folder = path.join(__dirname, 'images')
// let createFolder = fs.mkdirSync(folder);
// console.log(createFolder);

// 7. Read Folder – fs.readdirSync()
// const files = fs.readdirSync(__dirname);
// console.log(files);

// 8. Delete Folder – fs.rmdirSync()
let deleteFolder = fs.rmdirSync('images');
console.log(deleteFolder);

// 9. Delete Folder – fs.rmSync()
// let deleteContentedtFolder = fs.rmSync('images', { recursive: true, force: true });
// console.log(deleteContentedtFolder);


// 10. File Information – fs.statSync()

// const stats = fs.statSync('index.js');

// console.log(stats.size);   //  1265
// console.log(stats.isFile());   // true
// console.log(stats.isDirectory());  // false






