//  9.2 fs Module (File System)
// const path = require('path')
// const fs = require('fs');
// const fileName = 'test.txt';
// const filePath = path.join(__dirname , fileName)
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
// let deleteFolder = fs.rmdirSync('images');
// console.log(deleteFolder);

// 9. Delete Folder – fs.rmSync()
// let deleteContentedtFolder = fs.rmSync('images', { recursive: true, force: true });
// console.log(deleteContentedtFolder);


// 10. File Information – fs.statSync()

// const stats = fs.statSync('index.js');

// console.log(stats.size);   //  1265
// console.log(stats.isFile());   // true
// console.log(stats.isDirectory());  // false

// ========================================================================================================================

// Asynchronous Methods

// const path = require('path')
// const fs = require('fs');
// const fileName = 'test.txt';
// const filePath = path.join(__dirname, fileName)

// 1. Create – fs.writeFile()
// fs.writeFile('index.txt', 'Hello World', (err) => {
//     if (err) throw err;

//     console.log('File created successfully');
// });

// 2. Read – fs.readFile()
// fs.readFile('index.txt', 'utf-8', (err, data) => {
//     if (err) console.error(err);
//     console.log(data);
// })

// 3. Update – fs.appendFile()
// fs.appendFile('index.txt', ' Welcome', (err) => {
//     if (err) throw err;

//     console.log('Data added successfully');
// });


// 4. Delete – fs.unlink()
// fs.unlink('index.txt' , (err)=>{
// if(err) throw err;
// console.log('File deleted successfully');

// })


// 5. Rename – fs.rename()
// fs.rename('index.txt', 'home.txt', (err) => {
//     if (err) throw err;

//     console.log('File renamed successfully');
// });



// 6. Create Folder – fs.mkdir()
// fs.mkdir('images', (err) => {
//     if (err) throw err;

//     console.log('Folder created successfully');
// });


// 7. Read Folder – fs.readdir()
// fs.readdir(__dirname, (err, files) => {
//     if (err) throw err;

//     console.log(files);
// });


// 8. Delete Empty Folder – fs.rmdir()
// fs.rmdir('images', (err) => {
//     if (err) throw err;

//     console.log('Folder deleted successfully');
// });

// 9. Delete Folder – fs.rm()
// fs.rm('images', { recursive: true, force: true }, (err) => {
//     if (err) throw err;

//     console.log('Folder deleted successfully');
// });


// 10. File Information – fs.stat()

// fs.stat('index.txt', (err, stats) => {
//     if (err) throw err;

//     console.log(stats.size);
//     console.log(stats.isFile());
//     console.log(stats.isDirectory());
// });



// ========================================================================================================================



// Promise-based FS Methods

// const fs = require('fs');
// const fs = require('fs/promises');


// 1. Create – fs.writeFile()
// fs.promises.writeFile('zz.txt', 'Hello World')
//     .then(() => {
//         console.log('File created successfully');
//     })
//     .catch((err) => {
//         console.log(err);
//     });




// 2. Read – fs.readFile()
// fs.promises.readFile('zz.txt', 'utf8')
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((err) => {
//         console.log(err);
//     });




// 3. Update – fs.appendFile()
// fs.promises.appendFile('zz.txt', ' Welcome')
//     .then(() => {
//         console.log('Data added successfully');
//     })
//     .catch((err) => {
//         console.log(err);
//     });



// 4. Delete – fs.unlink()
// fs.promises.unlink('zz.txt')
//     .then(() => {
//         console.log('File deleted successfully');
//     })
//     .catch((err) => {
//         console.log(err);
//     });



// 5. Rename – fs.rename()
// fs.promises.rename('zz.txt', 'home.txt')
//     .then(() => {
//         console.log('File renamed successfully');
//     })
//     .catch((err) => {
//         console.log(err);
//     });




// ========================================================================================================================

// Using Async/Await with FS Promises

const fs = require('fs');
// const fs = require('fs/promises');

// 1.
async function createFile() {
    try {
        await fs.promises.writeFile('index.txt', 'Hello World');
        console.log('File created successfully');

    } catch (err) {
        console.log(err);
    }
}

createFile();

// 2.
// async function readFile() {
//     try {
//         let data = await fs.promises.readFile('index.txt', 'utf-8');
//         console.log(data);

//     } catch (err) {
//         console.log(err);
//     }
// }

// readFile();


// 3.
// async function updateFile() {
//     try {
//         await fs.promises.appendFile('index.txt', "Atruba")
//         console.log('file updated succesfully');
//     } catch (err) {
//         console.error(err);

//     }


// }

// updateFile()


// 4
// async function deleteFile() {
//     try {
//         await fs.promises.unlink('index.txt')
//         console.log("data");

//     } catch (err) {
//         console.log(err);

//     }
// }


// deleteFile()


// 5
// async function renameFile() {
//     try {
//         await fs.promises.rename('index.txt', 'MY.txt')
//         console.log('file name changed');

//     } catch (err) {
//         console.log(err);

//     }
// }

// renameFile()