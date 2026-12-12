# Node.js Complete Notes

## Table of Contents

- [Node.js Complete Notes](#nodejs-complete-notes)
  - [Table of Contents](#table-of-contents)
- [1. Node.js Introduction](#1-nodejs-introduction)
  - [1.1 What is Node.js?](#11-what-is-nodejs)
  - [1.2 Why do we use Node.js?](#12-why-do-we-use-nodejs)
  - [1.3 Features of Node.js](#13-features-of-nodejs)
  - [1.4 Node.js Architecture](#14-nodejs-architecture)
- [2. Node.js Installation](#2-nodejs-installation)
  - [2.1 Verify Node.js Installation](#21-verify-nodejs-installation)
  - [2.2 What is npm?](#22-what-is-npm)
  - [2.3 Node.js vs NPM](#23-nodejs-vs-npm)
  - [2.4 Important Commands](#24-important-commands)
- [3. Node.js REPL and CLI](#3-nodejs-repl-and-cli)
  - [3.1 What is REPL?](#31-what-is-repl)
  - [3.2 Four Steps of REPL](#32-four-steps-of-repl)
  - [3.3 How to Open REPL?](#33-how-to-open-repl)
  - [3.4 How to Exit REPL?](#34-how-to-exit-repl)
  - [3.5 What is CLI?](#35-what-is-cli)
  - [3.6 Important Node.js CLI Commands](#36-important-nodejs-cli-commands)
- [4. Node.js vs Browser JavaScript](#4-nodejs-vs-browser-javascript)
  - [4.1 What is Browser JavaScript?](#41-what-is-browser-javascript)
    - [Browser JavaScript Global Objects](#browser-javascript-global-objects)
    - [Example:](#example)
  - [4.2 What is Node.js?](#42-what-is-nodejs)
    - [Node.js ke Global Objects](#nodejs-ke-global-objects)
    - [Example:](#example-1)
    - [IN BROWSER](#in-browser)
    - [IN NODE.JS](#in-nodejs)
- [5. Modules: Built-in, Core, Custom and Third-party](#5-modules-built-in-core-custom-and-third-party)
  - [5.1 Types of Node.js Modules](#51-types-of-nodejs-modules)
    - [5.1.1 Built-in Modules](#511-built-in-modules)
    - [5.1.2 Custom Modules](#512-custom-modules)
    - [5.1.3 Third-party Modules](#513-third-party-modules)
- [6. CommonJS Modules and ES Modules](#6-commonjs-modules-and-es-modules)
  - [Example](#example-2)
    - [Importing and Exporting Modules](#importing-and-exporting-modules)
    - [In package.json File](#in-packagejson-file)
- [7. require(), module.exports, exports, import and export](#7-require-moduleexports-exports-import-and-export)
  - [What is module.exports?](#what-is-moduleexports)
    - [math.js file](#mathjs-file)
  - [What is require()?](#what-is-require)
    - [app.js file](#appjs-file)
- [8. Named Exports and Default Exports](#8-named-exports-and-default-exports)
    - [math.js file](#mathjs-file-1)
    - [index.js file](#indexjs-file)
- [9. Important Node.js Built-in Modules](#9-important-nodejs-built-in-modules)
  - [9.1 Path Module](#91-path-module)
  - [9.2 os Module](#92-os-module)
  - [9.3 fs Module (File System)](#93-fs-module-file-system)
  - [9.4 Event Module](#94-event-module)
  - [9.5 http Module](#95-http-module)
- [10. File System: read, write, append, delete and rename files](#10-file-system-read-write-append-delete-and-rename-files)
- [11. Create and read directories](#11-create-and-read-directories)
- [12. Callbacks and Callback Hell](#12-callbacks-and-callback-hell)
- [13. Promises, Promise Chaining, .then(), .catch() and .finally()](#13-promises-promise-chaining-then-catch-and-finally)
- [14. Async/Await and Try/Catch](#14-asyncawait-and-trycatch)
- [15. Synchronous vs Asynchronous programming](#15-synchronous-vs-asynchronous-programming)
- [16. Blocking vs Non-blocking operations](#16-blocking-vs-non-blocking-operations)
- [17. Asynchronous Architecture.](#17-asynchronous-architecture)
- [18. Request and Response objects](#18-request-and-response-objects)
- [19. HTTP status codes in Node.js](#19-http-status-codes-in-nodejs)

---

# 1. Node.js Introduction

## 1.1 What is Node.js?

Node.js is a JavaScript runtime environment that allows us to run JavaScript outside the browser.

## 1.2 Why do we use Node.js?

There are different reasons for using Node.js:

1. **Backend Development:** To build server-side applications.
2. **API Development:** To create APIs.
3. **Database Connection:** To connect databases such as MongoDB and MySQL.
4. **File Handling:** To create, read, update, and delete files.
5. **Real-time Applications:** To build chat applications and live notifications.
6. **Full-stack Development:** To develop both frontend and backend applications using JavaScript.

## 1.3 Features of Node.js

- **Asynchronous:** Handles multiple operations efficiently.
- **Non-blocking:** The entire server does not get blocked while waiting for one operation to complete.
- **Single-threaded:** Uses a single main thread for JavaScript execution.
- **Fast Execution:** Built on Google Chrome's V8 JavaScript engine.
- **Event-driven:** Handles operations through events.
- **Cross-platform:** Works on Windows, Linux, and macOS.
- **Scalable:** Can handle multiple client requests efficiently.
- **Open-source:** Free to use, and its source code is publicly available.

## 1.4 Node.js Architecture

Node.js architecture explains how Node.js receives requests, executes JavaScript code and handles asynchronous operations.

1. **V8 Engine:** Executes JavaScript code.
2. **Call Stack:** Executes JavaScript functions.
3. **Event Loop:** Helps manage asynchronous operations.
4. **Callback Queue:** Holds ready-to-execute callbacks until they can be processed.
5. **libuv:** Provides asynchronous I/O and event loop functionality.
6. **Thread Pool:** Handles certain background tasks.

---

# 2. Node.js Installation

Node.js installation means downloading and setting up Node.js on our computer so that we can execute JavaScript outside the browser.

## 2.1 Verify Node.js Installation

```bash
node -v
```

Example output: `v22.15.0`

```bash
npm -v
```

Example output: `10.9.2`

If the versions are displayed, it means both have been successfully installed.

## 2.2 What is npm?

npm stands for Node Package Manager. It is used to install and manage packages in Node.js projects.

## 2.3 Node.js vs NPM

| Node.js                      | NPM                              |

| ---------------------------- | -------------------------------- |

| JavaScript runtime           | Package manager                  |

| JS run karta hai             | Packages install karta hai       |

| Backend mein use hota hai    | Dependencies manage karta hai    |

| Server create kar sakte hain | Libraries install kar sakte hain |

## 2.4 Important Commands

- `node -v` — Check Node.js version.
- `npm -v` — Check npm version.
- `node index.js` — Execute a JavaScript file.
- `node` — Open Node.js REPL.
- `Ctrl + C` — Stop a running process or exit REPL.

---

# 3. Node.js REPL and CLI

## 3.1 What is REPL?

REPL stands for Read, Evaluate, Print, Loop. It is an interactive environment that allows us to execute JavaScript code directly in the terminal.

## 3.2 Four Steps of REPL

- **Read:** Reads the JavaScript code.
- **Evaluate:** Executes the code.
- **Print:** Displays the result.
- **Loop:** Waits for the next command.

## 3.3 How to Open REPL?

```bash
node
```

## 3.4 How to Exit REPL?

```bash
.exit
```

Or press `Ctrl + C` twice.

## 3.5 What is CLI?

CLI stands for Command Line Interface. It allows users to interact with a computer or software by typing commands in a terminal.

## 3.6 Important Node.js CLI Commands

1. **node** — Opens REPL.
2. **node -v** — Checks Node.js version.
3. **npm -v** — Checks npm version.
4. **node index.js** — Executes a JavaScript file.
5. **node --help** — Displays Node.js help.
6. **node --watch index.js** — Automatically restarts the program when files change.

---

# 4. Node.js vs Browser JavaScript

## 4.1 What is Browser JavaScript?

Browser JavaScript is JavaScript that runs inside a web browser, such as Google Chrome, Firefox, or Microsoft Edge.

### Browser JavaScript Global Objects

| Global Objects | Purpose                                         |

| -------------- | ----------------------------------------------- |

| window         | Represents the browser window.                  |

| document       | Provides access to the HTML document (webpage). |

### Example:

```js
// in browser

console.log(window); // → Works
console.log(document); // → Works

console.log(global); // → Not available by default (ReferenceError)
console.log(process); // → Not available by default (ReferenceError)
```

## 4.2 What is Node.js?

Node.js is a JavaScript runtime environment that allows us to run JavaScript outside the browser.

### Node.js ke Global Objects

| Global Objects | Purpose                                                     |

| -------------- | ----------------------------------------------------------- |

| global         | Represents the global object in Node.js.                    |

| process        | Provides information about and the current Node.js process. |

### Example:

```js
// in node.js

console.log(window); // → Not available (ReferenceError)
console.log(document); // → Not available (ReferenceError)

console.log(global); // → Works
console.log(process); // → Works
```

`globalThis` -> Modern JavaScript mein globalThis bhi hota hai, jo browser aur Node.js dono mein global object ko access karne ka standard tareeqa hai.

```js
// in browser

console.log(globalThis); // -> return Window object

// in node.js

console.log(globalThis); // -> return global object
```

### IN BROWSER

```js
console.log(globalThis.window);

console.log(globalThis.document);
```

### IN NODE.JS

```js
console.log(globalThis.global);

console.log(globalThis.process);
```

---

# 5. Modules: Built-in, Core, Custom and Third-party

Module is a reusable piece of code that we can use in different files of our project.

## 5.1 Types of Node.js Modules

- **Built-in:** Already provided by Node.js.
- **Custom:** Created by developers.
- **Third-party:** Installed separately.

### 5.1.1 Built-in Modules

Built-in modules are modules that come pre-installed with Node.js.

| Module   | Purpose                          |

| -------- | -------------------------------- |

| `fs`     | Files handle karna               |

| `path`   | File paths manage karna          |

| `http`   | HTTP server create karna         |

| `os`     | Operating system information     |

| `events` | Events handle karna              |

| `crypto` | Encryption aur hashing           |

| `url`    | URLs handle karna                |

| `stream` | Data ko chunks mein handle karna |

| `buffer` | Binary data handle karna         |

### 5.1.2 Custom Modules

Custom modules are modules that developers create themselves according to their project requirements.

```text
myProject/

│
├── index.js
└── math.js
```

### 5.1.3 Third-party Modules

Third-party modules are packages created by other developers and installed separately to use in our projects.

| Package  | Purpose                               |

| -------- | ------------------------------------- |

| Express  | Backend server aur routing            |

| Mongoose | MongoDB ke saath work karna           |

| dotenv   | Environment variables manage karna    |

| cors     | Cross-origin requests control karna   |

| bcrypt   | Password hashing                      |

| nodemon  | Development mein server restart karna |

When we install a third-party package, npm creates a `node_modules` folder inside the project.

- **node_modules** → Installed packages aur unki dependencies contain karta hai.
- **package.json** → Project information aur dependencies contain karta hai.
- **package-lock.json** → Installed dependencies ki exact versions aur dependency tree record karta hai.

---

# 6. CommonJS Modules and ES Modules

## Example

Suppose you are creating a project. In that project:

- `app.js` — Main file
- `math.js` — Mathematical functions
- `user.js` — User-related functions

### Importing and Exporting Modules

| Operation       | CommonJS         | ES Modules |

| --------------- | ---------------- | ---------- |

| Import a module | `require()`      | `import`   |

| Export a module | `module.exports` | `export`   |

### In package.json File

1. `"type": "module"` → ES Modules (import/export) use kar sakte hain.
2. `"type": "commonjs"` → CommonJS (require/module.exports) use kar sakte hain.

---

# 7. require(), module.exports, exports, import and export

## What is module.exports?

module.exports is used to export code from a CommonJS module so that other files can use it.

### math.js file

```js
function add(a, b) {
  return a + b;
}

function mult(a, b) {
  return a * b;
}

module.exports = add;
module.exports = mult; //  ->>   module.exports can export one value at a time. When you reassign it to another function, the previous exported value is replaced.
```

## What is require()?

require() is used to import code from another file or module in CommonJS.

### app.js file

```js
const add = require("./math");

console.log(add(10, 20));
```

---

# 8. Named Exports and Default Exports

### math.js file

```js
// DEFAULT-EXPORT

function add(a, b) {
  return a + b;
}

module.exports = add;

// NAME-EXPORT

function add2(a, b) {
  return a + b;
}

let myname = "atruba";

module.exports = { add2, myname };
```

### index.js file

```js
// DEFAULT-IMPORT

const add = require("./math.js");

console.log(add(10, 20));

// NAME-IMPORT

const { myname, add2 } = require("./math");

console.log(add2(10, 10));
console.log(myname);

// or you can use this syntax as well, if you have more things to import
const math = require("./math");

console.log(math.add2(2, 3));
console.log(math.myname);
```

---

# 9. Important Node.js Built-in Modules

## 9.1 Path Module

Node.js provides the path module to work with file and folder paths. Whenever we want to find, create, or modify the path of a file or folder, we use the path module.

**Special Node.js Constants**

1. **\_\_filename** -> its a special variable in Node.js that returns the complete absolute path of the current file, including its file name.

```js
console.log(__filename); // D:\2. ATRUBA\Node\index.js
```

2. **\_\_dirname** -> is a special variable in Node.js that returns the complete absolute path of the directory (folder) in which the current file is located.

```js
console.log(__dirname); // D:\2. ATRUBA\Node
```

**Path Module Features**

1. **path.parse()** -> It breaks a file path into different parts, such as root, directory, file name, extension, etc.

```js
const path = require("path");
console.log(path.parse("D:/Projects/app.js"));

// example:2
let currentFilePath = __filename; //  D:\2. ATRUBA\Node\index.js
let res = path.parse(currentFilePath);
console.log(res);
```

**output**

```
{
  root: 'D:\\',
  dir: 'D:\\2. ATRUBA\\Node',
  base: 'index.js',
  ext: '.js',
  name: 'index'
}

```

2. **path.join()** -> It joins multiple path segments together to create a single path.

```js
const path = require("path");
console.log(path.join("folder", "files", "app.js"));
```

**output**

```
folder/files/app.js

```

3. **path.resolve()** -> combines the given path with the current working directory and creates a complete absolute path.

```js
const path = require("path");
console.log(path.resolve("folder", "subFolder", "index.js"));
```

**output**

```
D:\2. ATRUBA\Node\folder\subFolder\index.js

```

4. **path.extname()** -> returns the extension of a file.

```js
console.log(path.extname(currentFilePath)); // .js
console.log(path.extname("image.png")); // .png
console.log(path.extname("style.css")); // .css
console.log(path.extname("index.html")); // .html
```

**output**

```
.js
.png
.css
.html

```

5. **path.basename()** -> It returns the file name from the complete path.

```js
console.log(path.basename(currentFilePath));
console.log(path.basename("D:/projects/index.html"));
console.log(path.basename("D:/projects/index.css"));
// If you want to remove the file extension.
console.log(path.basename("D:/projects/index.css", ".css")); // ->  index
```

**output**

```
index.js
index.html
index.css

```

6. **path.dirname()** -> It returns the directory (folder) path from a file path.

```js
console.log(path.dirname(currentFilePath));
console.log(path.dirname("D:/projects/index.js"));
```

**output**

```
D:\2. ATRUBA\Node
D:/projects

```

7. **path.sep** -> It returns the path separator according to the operating system.

```js
console.log(path.sep); // ->  \
```

---

## 9.2 os Module

The OS module in Node.js provides information about our computer's operating system, memory, CPU, network, and user details.

| Method                 | Definition                                                                            |

| ---------------------- | ------------------------------------------------------------------------------------- |

| os.platform()          | Returns the platform of the operating system, such as Windows, Linux, or macOS.       |

| os.arch()              | Returns the CPU architecture, such as x64 or arm64.                                   |

| os.freemem()           | Returns the amount of free RAM available on the computer in bytes.                    |

| os.totalmem()          | Returns the total RAM of the computer in bytes.                                       |

| os.uptime()            | Returns how many seconds the computer has been running since its last boot (startup). |

| os.homedir()           | Returns the path of the current user's home directory.                                |

| os.hostname()          | Returns the computer's hostname (computer name).                                      |

| os.networkInterfaces() | Returns information about the computer's network connections and IP addresses.        |

| os.cpus()              | Returns information about the computer's CPU processors.                              |

| os.tmpdir()            | Returns the path of the computer's temporary files directory.                         |

```js
const os = require("os");

// 1. Returns the operating system platform
console.log("Platform:", os.platform());
//   win32

// 2. Returns the CPU architecture
console.log("Architecture:", os.arch());
// x64

// 3. Returns the available free RAM in bytes
console.log("Free Memory:", os.freemem(), "in bytes");
// 2284130304

// 4. Returns the total RAM in bytes
console.log("Total Memory:", os.totalmem());
// 8476094464

// 5. Returns how many seconds the computer has been running
console.log("Uptime:", os.uptime());
// 337122.734

// 6. Returns the current user's home directory
console.log("Home Directory:", os.homedir());
// C:\Users\USER

// 7. Returns the computer's hostname
console.log("Hostname:", os.hostname());
//  DESKTOP-12345678

// 8. Returns network information
console.log("Network Interfaces:", os.networkInterfaces());

// 9. Returns CPU information
console.log("CPUs:", os.cpus());

// 10. Returns the temporary directory path
console.log("Temporary Directory:", os.tmpdir());
```

---

## 9.3 fs Module (File System)

The FS (File System) module in Node.js allows us to create, read, update, delete, and manage files and folders on our computer.

**Synchronous Methods** -> Synchronous methods execute one operation at a time and wait for it to finish before moving to the next line of code.

**1. Create – fs.writeFileSync()** -> Creates a new file and writes data into it. If the file already exists, it replaces the existing data.

```js
const fs = require("fs");

const path = require("path");
const fileName = "test.txt";
const filePath = path.join(__dirname, fileName);

let createFile = fs.writeFileSync(
  filePath,
  "Hello World, Now we play with Node 2",
  "utf8",
);
console.log(createFile);
```

**2. Read – fs.readFileSync()** -> Reads the data from an existing file and returns it.

```js
const readFile = fs.readFileSync(filePath, "utf-8");
console.log(readFile);

//if you dont want to use utf-8 then use tostring() method.
// const readFile = fs.readFileSync(filePath);
// console.log(readFile.toString());
```

**3. Update – fs.appendFileSync()** -> Adds new data to the end of an existing file without removing the old data.

```js
let updateFile = fs.appendFileSync(filePath, "\n and its methods");
console.log(updateFile);
```

**4. Delete – fs.unlinkSync()** -> Deletes an existing file.

```js
let deleteFile = fs.unlinkSync(filePath);
console.log(deleteFile);
```

**5. Rename – fs.renameSync()** -> Renames an existing file or moves it to another location.

```js
// you can make path like that OR
let renamefilePath = path.join(__dirname, "home2.txt");
let renameFile = fs.renameSync(filePath, renamefilePath);
console.log(renameFile);

// can do this also
// let renameFile = fs.renameSync(filePath, 'updated.txt');
// console.log(renameFile);
```

**6. Create Folder – fs.mkdirSync()** -> Creates a new directory (folder).

```js
let folder = path.join(__dirname, "images");
let createFolder = fs.mkdirSync(folder);
console.log(createFolder);
```

**7. Read Folder – fs.readdirSync()** -> Reads and returns the names of files and folders inside a directory.

```js
const files = fs.readdirSync(__dirname);
console.log(files);
```

**8. Delete Folder – fs.rmdirSync()** -> Removes an empty directory (folder).

```js
let deleteFolder = fs.rmdirSync("images");
console.log(deleteFolder);
```

**9. Delete Folder – fs.rmSync()** -> Removes a file or directory, including its contents when recursive mode is enabled.

```js
let deleteContentedtFolder = fs.rmSync("images", {
  recursive: true,
  force: true,
});
console.log(deleteContentedtFolder);
```

- **recursive: true** = Deletes all files and subfolders inside a folder as well.
- **force: true** = Does not throw an error if the file or folder does not exist.

**10. File Information – fs.statSync()** -> Returns information about a file or directory.

```js
const stats = fs.statSync("index.js");

console.log(stats.size); //  1265
console.log(stats.isFile()); // true
console.log(stats.isDirectory()); // false
```

---

**Asynchronous Methods** -> Asynchronous methods perform file operations without blocking the execution of other code while waiting for the operation to finish.

- In asynchronous methods, we usually use a Callback Function.

**1. Create – fs.writeFile()** -> Creates a new file and writes data into it. If the file already exists, it replaces the existing data.

```js
fs.writeFile("index.txt", "Hello World", (err) => {
  if (err) throw err;

  console.log("File created successfully");
});
```

**2. Read – fs.readFile()** -> Reads the data from an existing file.

```js
fs.readFile("index.txt", "utf8", (err, data) => {
  if (err) throw err;

  console.log(data);
});
```

**3. Update – fs.appendFile()** -> Adds new data to the end of an existing file without removing the old data.

```js
fs.appendFile("index.txt", " Welcome", (err) => {
  if (err) throw err;

  console.log("Data added successfully");
});
```

**4. Delete – fs.unlink()** -> Deletes an existing file.

```js
fs.unlink("index.txt", (err) => {
  if (err) throw err;

  console.log("File deleted successfully");
});
```

**5. Rename – fs.rename()** -> Renames an existing file or moves it to another location.

```js
fs.rename("index.txt", "home.txt", (err) => {
  if (err) throw err;

  console.log("File renamed successfully");
});
```

**6. Create Folder – fs.mkdir()** -> Creates a new directory (folder).

```js
fs.mkdir("images", (err) => {
  if (err) throw err;

  console.log("Folder created successfully");
});
```

**7. Read Folder – fs.readdir()** -> Reads and returns the names of files and folders inside a directory.

```js
fs.readdir("images", (err, files) => {
  if (err) throw err;

  console.log(files);
});
```

**8. Delete Empty Folder – fs.rmdir()** -> Removes an empty directory (folder).

```js
fs.rmdir("images", (err) => {
  if (err) throw err;

  console.log("Folder deleted successfully");
});
```

**9. Delete Folder – fs.rm()** -> Removes a file or directory, including its contents when recursive mode is enabled.

```js
fs.rm("images", { recursive: true, force: true }, (err) => {
  if (err) throw err;

  console.log("Folder deleted successfully");
});
```

**10. File Information – fs.stat()** -> Returns information about a file or directory.

```js
fs.stat("index.txt", (err, stats) => {
  if (err) throw err;

  console.log(stats.size);
  console.log(stats.isFile());
  console.log(stats.isDirectory());
});
```

---

**Promise-based FS Methods** Now, we will perform the same CRUD operations using Promise methods.

**1. Create – fs.writeFile()**

```js
// const fs = require('fs');
const fs = require("fs/promises");

// fs.promises.writeFile('index.txt', 'Hello World')
fs.writeFile("index.txt", "Hello World")
  .then(() => {
    console.log("File created successfully");
  })
  .catch((err) => {
    console.log(err);
  });
```

**2. Read – fs.readFile()**

```js
fs.promises
  .readFile("index.txt", "utf8")
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });
```

**3. Update – fs.appendFile()**

```js
fs.appendFile("index.txt", " Welcome")
  .then(() => {
    console.log("Data added successfully");
  })
  .catch((err) => {
    console.log(err);
  });
```

**4. Delete – fs.unlink()**

```js
fs.unlink("index.txt")
  .then(() => {
    console.log("File deleted successfully");
  })
  .catch((err) => {
    console.log(err);
  });
```

**5. Rename – fs.rename()**

```js
fs.rename("index.txt", "home.txt")
  .then(() => {
    console.log("File renamed successfully");
  })
  .catch((err) => {
    console.log(err);
  });
```

**Using Async/Await with FS Promises** We can use Promise methods with async/await as well as .then() and .catch().

**1. Create File – writeFile()**

```js
// const fs = require('fs');
const fs = require("fs/promises");

async function createFile() {
  try {
    await fs.writeFile("index.txt", "Hello World");
    console.log("File created successfully");
  } catch (err) {
    console.log(err);
  }
}

createFile();
```

**2. Read File – readFile()**

```js
async function readFile() {
  try {
    const data = await fs.readFile("index.txt", "utf8");
    console.log(data);
  } catch (err) {
    console.log(err);
  }
}

readFile();
```

**3. Update File – appendFile()**

```js
async function updateFile() {
  try {
    await fs.appendFile("index.txt", " Welcome");
    console.log("Data added successfully");
  } catch (err) {
    console.log(err);
  }
}

updateFile();
```

**4. Delete File – unlink()**

```js
async function deleteFile() {
  try {
    await fs.unlink("index.txt");
    console.log("File deleted successfully");
  } catch (err) {
    console.log(err);
  }
}

deleteFile();
```

**5. Rename File – rename()**

```js
async function renameFile() {
  try {
    await fs.rename("index.txt", "home.txt");
    console.log("File renamed successfully");
  } catch (err) {
    console.log(err);
  }
}

renameFile();
```

**Node.js FS Module – Complete Methods Comparison**

| Operation            | Synchronous        | Asynchronous (Callback) | With Promises  | With Async/Await     |

| -------------------- | ------------------ | ----------------------- | -------------- | -------------------- |

| Create / Write File  | `writeFileSync()`  | `writeFile()`           | `writeFile()`  | `await writeFile()`  |

| Read File            | `readFileSync()`   | `readFile()`            | `readFile()`   | `await readFile()`   |

| Update / Append File | `appendFileSync()` | `appendFile()`          | `appendFile()` | `await appendFile()` |

| Delete File          | `unlinkSync()`     | `unlink()`              | `unlink()`     | `await unlink()`     |

| Rename File          | `renameSync()`     | `rename()`              | `rename()`     | `await rename()`     |

| Create Folder        | `mkdirSync()`      | `mkdir()`               | `mkdir()`      | `await mkdir()`      |

| Read Folder          | `readdirSync()`    | `readdir()`             | `readdir()`    | `await readdir()`    |

| Delete Empty Folder  | `rmdirSync()`      | `rmdir()`               | `rmdir()`      | `await rmdir()`      |

| Remove File/Folder   | `rmSync()`         | `rm()`                  | `rm()`         | `await rm()`         |

| Get File Information | `statSync()`       | `stat()`                | `stat()`       | `await stat()`       |

---

## 9.4 Event Module

The Event module in Node.js allows us to create, handle and manage custom events in our applications.An Event is an action or activity that happens in a program.

- **require('events')** = Node.js built-in Event module.
- **new EventEmitter()** = A variable that stores the EventEmitter class. Creates a new object of the EventEmitter class.
- **event** = We use this object to manage events.

**Important EventEmitter Methods**

| Method | Purpose |

|---|---|

| `on()` | Listens for an event. |

| `emit()` | Triggers an event. |

| `once()` | Listens for an event only once. |

| `removeListener()` | Removes a specific event listener. |

| `removeAllListeners()` | Removes all listeners from an event. |

| `listenerCount()` | Returns the number of listeners for an event. |

| `listeners()` | Returns the registered listeners for an event. |

**1. on() Method** -> The on() method is used to register a listener for a specific event.<br>
**Listeners -> functions**

```js
// Node.js built-in Event module.
const EventEmitter = require("events");

const event = new EventEmitter();

event.on("greet", () => {
  console.log("Hello! Welcome to Node.js");
});
```

**2. emit() Method** -> The emit() method is used to trigger or fire an event.

```js
event.emit("greet");
```

**3. once() Method** -> The once() method executes the event listener only one time.

```js
event.once("welcome", () => {
  console.log("Welcome to Node.js");
});

event.emit("welcome");
event.emit("welcome");
event.emit("welcome");
```

**4. removeListener() Method** -> The removeListener() method is used to remove a specific event listener.

- **Important Point:** For **removeListener()**, we must provide the same function reference that we registered using event.on().

```js
// Listener / callback functon
const greet = () => {
  console.log("Hello!");
};

// Register Event
event.on("greet", greet);

// Remove Event Listener
event.removeListener("greet", greet);

// Trigger Event
event.emit("greet");
```

**5. removeAllListeners() Method** -> The removeAllListeners() method removes all listeners registered for a specific event.

```js
event.on("greet", () => {
  console.log("Hello!");
});

event.on("greet", () => {
  console.log("Welcome!");
});

// Remove all listeners
event.removeAllListeners("greet");

// Trigger Event
event.emit("greet");
```

- removeListener(): When we want to remove a specific listener from an event, we pass its function reference as an argument.

- removeAllListeners(): When we want to remove all listeners registered under the same event name, we only pass the event name.

**6. listenerCount() Method** -> The listenerCount() method returns the number of listeners registered for a specific event.

```js
event.on("greet", () => {
  console.log("Hello!");
});

event.on("greet", () => {
  console.log("Welcome!");
});

console.log(event.listenerCount("greet")); //2
```

**7. listeners() Method** -> The listeners() method returns an array containing all registered listener functions for a specific event.

```js
const greet = () => {
  console.log("Hello!");
};

const welcome = () => {
  console.log("Welcome!");
};

event.on("message", greet);
event.on("message", welcome);

console.log(event.listeners("message"));
```

**8. Passing Arguments with emit()** -> We can also pass arguments to the callback function when triggering an event.

```js
// Pass Argument
event.on("greet", (name) => {
  console.log(`Hello ${name}`);
});

event.emit("greet", "Atruba");

// Pass 2 Argument
event.on("greet", (name, dprt) => {
  console.log(`Hello ${name} ${dprt}`);
});

event.emit("greet", "Atruba", "CS");

// Passing OBJ as an Arguments
event.on("greet", (user) => {
  console.log(`Hello ${user.name} ${user.dprt}`);
});

// Pass Argument
event.emit("greet", { name: "Atruba", dprt: "CS" });
```

**Event Challenge**

```js
const eventEmitter = require("events");
const event = new eventEmitter();
const fs = require("fs");

let eventTrigger = {
  userLogin: 0,
  userLogOut: 0,
  userUpdated: 0,
  userPurchase: 0,
};

// Read-File
if (fs.existsSync("eventData.json")) {
  eventTrigger = JSON.parse(fs.readFileSync("eventData.json", "utf-8"));
}

// Write-file function to call on every event
let saveEventData = () => {
  fs.writeFileSync("eventData.json", JSON.stringify(eventTrigger, null, 2));
};

// event 1
event.on("user-login", (name) => {
  eventTrigger.userLogin++;
  saveEventData();
  console.log(`${name} log in`);
});

// event 2
event.on("user-logout", (name) => {
  eventTrigger.userLogOut++;
  saveEventData();
  console.log(`${name} log out`);
});

// event 3
event.on("user-update", (name, updatedItem) => {
  eventTrigger.userUpdated++;
  saveEventData();
  console.log(`${name} updated their ${updatedItem}`);
});

// event 4
event.on("user-purchase", (name, purchasedProd) => {
  eventTrigger.userPurchase++;
  saveEventData();
  console.log(`${name} purchased ${purchasedProd}`);
});

//summery
event.on("summary", () => {
  console.log(eventTrigger);
});

event.emit("user-login", "Atruba");
event.emit("user-logout", "Atruba");
event.emit("user-update", "Atruba", "email");
event.emit("user-purchase", "Atruba", "MMP");
//summery
event.emit("summary");
```

---

## 9.5 http Module

HTTP stands for **HyperText Transfer Protocol**. HTTP is a protocol that allows communication between a client and a server.

```js
// 1. First, we import the HTTP module.
const http = require("http");

// 2. The createServer() method is used to create an HTTP server in Node.js.
http.createServer((req, res) => {
  // Server logic
});

// `req`  Represents the client's request.
// `res`  Represents the server's response.

// 3. The listen() method is used to start the HTTP server on a specific port.
server.listen(port, callback);
```

**EXAMPLE**

```JS
const http = require('http');

const server = http.createServer((req, res) => {
    res.end('Hello World');
});

server.listen(3000, () => {
    console.log('Server is running');
});
```

- Imported the HTTP module using **require('http'**).
- Created a server using **createServer()**.
- Received the **req** and **res** parameters.
- Sent a response to the client using **res.end()**.
- Started the server on port 3000 using **listen(3000)**.

**1. req.url** -> The req.url property returns the URL path requested by the client.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url);

  res.end("Request received");
});

server.listen(3000);
```

**Open these URLs in your browser:**

```
http://localhost:3000/home
http://localhost:3000/about
http://localhost:3000/contact

```

**OUTPUT**

```
/home
/about
/contact

```

**2. req.method** -> The req.method property returns the HTTP method used by the client to send a request.

| Method | Purpose |

|---|---|

| `GET` | Receives data. |

| `POST` | Sends new data. |

| `PUT` | Updates existing data. |

| `PATCH` | Updates a specific part of existing data. |

| `DELETE` | Deletes data. |

```js
const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method);

  res.end("Request received");
});

server.listen(3000);
```

**3. req.headers** -> req.headers contains additional information about the request sent by the client to the server.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.headers);
});

server.listen(3000);
```

**Output**

```js
{
    host: 'localhost:3000',
    connection: 'keep-alive',
    'user-agent': 'Mozilla/5.0',
    accept: 'text/html',
    'content-type': 'application/json'
}
```

**4. res.write()** -> The res.write() method is used to send data from the server to the client.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Hello");
  res.write(" Atruba");

  res.end();
});

server.listen(3000);
```

**5. res.end()** -> The res.end() method is used to finish the server response.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Welcome to Node.js");
});

server.listen(3000);
```

**6. res.statusCode** -> The res.statusCode property is used to set the HTTP response status code.
**Common status codes:**

| Status Code | Meaning |

|---|---|

| `200` | OK (Success) |

| `201` | Created |

| `400` | Bad Request |

| `401` | Unauthorized |

| `403` | Forbidden |

| `404` | Not Found |

| `500` | Internal Server Error |

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 500;

  res.end("Success");
});

server.listen(3000);
```

- Press F12 on your keyboard for **browser**.
- Open the **Network** tab.
- Refresh the page **(Ctrl + R)**.
- Click on the **localhost** request.
- Open the **Headers** section.
- In the General section, you will see **Status Code: 200 OK**.

**7. res.setHeader()** -> The res.setHeader() method is used to set HTTP response headers.
`Content-Type: text/plain` tells the browser that the response is in plain text format

| Content-Type | Purpose |

|---|---|

| `text/plain` | Plain text |

| `text/html` | HTML content |

| `application/json` | JSON data |

| `text/css` | CSS content |

| `application/javascript` | JavaScript content |

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/html");

  res.end("<h1>Hello World</h1>");
});

server.listen(3000);
```

- Content-Type tells the browser what type of data the server is sending, so the browser can handle and display that data correctly.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain");
  res.end("<h1>Hello World</h1>"); //  <h1>Hello World</h1>

  res.setHeader("Content-Type", "text/html");
  res.end("<h1>Hello World</h1>"); // Hello World
});

server.listen(3000);
```

**8. res.writeHead()** -> The res.writeHead() method is used to send the response status code and headers together.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
  });

  res.end("Hello World");
});

server.listen(3000);
```

**Easy way to remember**

- **res.statusCode = 200** → Sets only the status code.
- **res.setHeader()** → Sets the response headers.
- **res.writeHead()** → Sets the status code and headers together.

**9. Creating Routes Using HTTP Module** -> Routes mean sending different responses according to different URLs.
**For example:**

- **/home** → Displays the Home Page.
- **/about** → Displays the About Page.
- **/contact** → Displays the Contact Page.

```js
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/home") {
    res.end("Welcome to Home Page");
  } else if (req.url === "/about") {
    res.end("Welcome to About Page");
  } else if (req.url === "/contact") {
    res.end("Welcome to Contact Page");
  } else {
    res.statusCode = 404;
    res.end("Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
```

**10. Sending JSON Data Using HTTP Module**

```js
const http = require("http");

const server = http.createServer((req, res) => {
  const user = {
    name: "Atruba",
    age: 22,
    course: "MERN Stack",
  };

  res.setHeader("Content-Type", "application/json");

  res.end(JSON.stringify(user));
});

server.listen(3000);
```

**11. Complete HTTP Module Methods Table**

| Method / Property | Purpose |

|---|---|

| `require('http')` | Imports the HTTP module. |

| `createServer()` | Creates an HTTP server. |

| `listen()` | Starts the server. |

| `req.url` | Returns the requested URL path. |

| `req.method` | Returns the HTTP request method. |

| `req.headers` | contains additional information about the request sent by the client to the server.|

| `res.write()` | Sends response data to Browser. |

| `res.end()` | Completes the response. |

| `res.statusCode` | Sets the response status code. |

| `res.setHeader()` | Sets the response header. |

| `res.writeHead()` | Sets the status code and headers. |

---

# 10. File System: read, write, append, delete and rename files

```js
const fs = require("fs");

// 1. Write File
fs.writeFile("student.txt", "Hello Node.js!", (err) => {
  if (err) throw err;
  console.log("File created successfully!");

  // 2. Read File
  fs.readFile("student.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("File Data:", data);

    // 3. Append File
    fs.appendFile("student.txt", "\nLearning File System.", (err) => {
      if (err) throw err;
      console.log("Data appended successfully!");

      // 4. Rename File
      fs.rename("student.txt", "newStudent.txt", (err) => {
        if (err) throw err;
        console.log("File renamed successfully!");

        // 5. Delete File
        fs.unlink("newStudent.txt", (err) => {
          if (err) throw err;
          console.log("File deleted successfully!");
        });
      });
    });
  });
});
```

# 11. Create and read directories

```js
const fs = require("fs");

// 1. Create Main Directory
fs.mkdir("students", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Main directory created successfully!");

    // 2. Create Nested Directories
    fs.mkdir("students/records/2026", { recursive: true }, (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("Nested directories created successfully!");

        // 3. Read Directory
        fs.readdir("students", (err, files) => {
          if (err) {
            console.log(err);
          } else {
            console.log("Directory Contents:", files);

            // 4. Read Directory with File Types
            fs.readdir("students", { withFileTypes: true }, (err, files) => {
              if (err) {
                console.log(err);
              } else {
                files.forEach((file) => {
                  if (file.isDirectory()) {
                    console.log("Folder:", file.name);
                  } else if (file.isFile()) {
                    console.log("File:", file.name);
                  }
                });
              }
            });
          }
        });
      }
    });
  }
});
```

- `recursive: true` Creates nested directories.
- `withFileTypes: true` | Identifies the types of files and folders.

# 12. Callbacks and Callback Hell

**Callbacks** -> A callback is a function that is passed as an argument to another function and executed later.

```js
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

function sayBye() {
  console.log("Good Bye!");
}

greet("Atruba", sayBye);
```

**Callback Hell**-> When multiple callback functions are nested inside each other, making the code difficult to read and manage, it is called Callback Hell.

```js
function first(callback) {
  console.log("First Task Completed");
  callback();
}

function second(callback) {
  console.log("Second Task Completed");
  callback();
}

function third(callback) {
  console.log("Third Task Completed");
  callback();
}

function fourth() {
  console.log("Fourth Task Completed");
}

// Nested Callbacks
first(() => {
  second(() => {
    third(() => {
      fourth();
    });
  });
});
```

# 13. Promises, Promise Chaining, .then(), .catch() and .finally()

**Promises** -> A Promise is an object that represents the eventual completion or failure of an asynchronous operation.

```js
const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Task completed successfully!");
  } else {
    reject("Task failed!");
  }
});

console.log(myPromise);
```

**.then(), .catch() and .finally()**

- `.then()` is used to handle the successful result of a Promise.
- `.catch()` is used to handle errors or rejected Promises.
- `.finally()` is executed when a Promise settles, whether it is fulfilled or rejected.

```js
const myPromise = new Promise((resolve, reject) => {
  let success = true;

  if (success) {
    resolve("Task completed successfully!");
  } else {
    reject("Task failed!");
  }
});

myPromise
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("Process finished!");
  });
```

**Promise Chaining** -> Promise Chaining means connecting multiple .then() methods together to perform asynchronous tasks one after another.

```js
const myPromise = new Promise((resolve, reject) => {
  resolve(10);
});

myPromise
  .then((result) => {
    console.log("First:", result);
    return result + 5;
  })
  .then((result) => {
    console.log("Second:", result);
    return result * 2;
  })
  .then((result) => {
    console.log("Third:", result);
  })
  .catch((error) => {
    console.log(error);
  });
```

# 14. Async/Await and Try/Catch

**async** -> async is a keyword used before a function to make it return a Promise.

- When we add async at the beginning of a function, that function automatically returns a Promise.

```js
async function greet() {
  return "Hello Atruba!";
}

console.log(greet()); //  Promise { 'Hello Atruba!' }
```

**await** -> await is used to wait for a Promise to settle and return its result.

```js
function getData() {
  return new Promise((resolve) => {
    resolve("Data received successfully!");
  });
}

async function showData() {
  let result = await getData();

  console.log(result);
}

showData(); // Data received successfully!
```

**try/catch** -> try/catch is used to handle errors in JavaScript without stopping the entire program unexpectedly.

```JS
try {

    console.log("Program Started");

    throw new Error("Something went wrong!");

} catch (error) {

    console.log("Error:", error.message);

}
```

**Async/Await with Try/Catch**<br>
Now, let's combine these two concepts.

```js
function getData() {
  return new Promise((resolve, reject) => {
    let success = true;

    if (success) {
      resolve("Data received successfully!");
    } else {
      reject(new Error("Failed to receive data!"));
    }
  });
}

async function showData() {
  try {
    let result = await getData();

    console.log(result);
  } catch (error) {
    console.log("Error:", error.message);
  }
}

showData();
```

**Async/Await vs Promise Chaining**<br>
Promise Chaining

```js
function getData() {
  return Promise.resolve("Data received!");
}

getData()
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log(error);
  });
```

Async/Await

```js
async function showData() {
  try {
    let result = await getData();

    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

showData();
```

---

# 15. Synchronous vs Asynchronous programming

**Synchronous** -> Synchronous programming means tasks are executed one by one. The next task waits until the current task is completed.

```js
console.log("Task 1");

function secondTask() {
  let start = Date.now();
  while (Date.now() - start < 3000) {
    // Wait for 3 seconds
  }
  console.log("Task 2");
}

secondTask();

console.log("Task 3");
```

Output:

```
Task 1
Task 2
Task 3

```

**Asynchronous** -> Asynchronous programming means tasks can run without waiting for other tasks to complete. The next task can continue while waiting for the previous task.

```js
console.log("Task 1");

setTimeout(() => {
  console.log("Task 2");
}, 3000);

console.log("Task 3");
```

Output:

```
Task 1
Task 3
Task 2

```

---

# 16. Blocking vs Non-blocking operations

**Blocking Operations** -> A blocking operation stops the next lines of code from running until the current task is finished.

- **Synchronous** operations are generally **blocking**.

**Non-blocking operations** -> A non-blocking operation allows other code to run while the current task is being completed in the background.

- **Asynchronous** operations are generally **non-blocking**.

# 17. Asynchronous Architecture.

1. **Event Loop** Event Loop is a mechanism in JavaScript that checks whether the Call Stack is empty and moves ready callbacks from queues to the Call Stack for execution.
2. **Call Stack** Call Stack is a place where JavaScript keeps track of functions and executes them one by one.
3. **Callback Queue** Callback Queue is a waiting area where callbacks of asynchronous tasks wait until the Call Stack becomes empty.
4. **Microtask Queue** Microtask Queue is a waiting area for high-priority asynchronous callbacks, such as Promise callbacks. These are executed before callbacks in the Callback Queue.
5. **libuv** libuv is a C library used by Node.js to handle asynchronous operations, timers, the Event Loop, and background tasks.
6. **Timers** Timers are used to execute a function after a specific amount of time or repeatedly after a given time interval.
7. **Thread Pool** Thread Pool is a group of worker threads provided by libuv that handles certain time-consuming tasks in the background without blocking the main thread.

---

# 18. Request and Response objects

1. **Request Object** Request Object contains the information that the client sends to the server.<br>
   **For example:**

- Which URL did the user open?
- Which HTTP method did the user use? (GET, POST)
- What data did the user send?
- What information is included in the user's request headers?

2. **Response Object** Response Object is used by the server to send a response back to the client.<br>
   **For example:**

- Send a message to the user.
- Send data.
- Send a status code.
- Set response headers.

1. req = Information coming from the client.
2. res = The response sent from the server.

---

# 19. HTTP status codes in Node.js

HTTP Status Codes are three-digit numbers sent by the server to tell the client whether a request was successful, failed, or needs further action.

**HTTP Status Codes ki 5 categories**

| Category | Meaning |

|---|---|

| `1xx` | Informational – The request is being processed. |

| `2xx` | Success – The request was completed successfully. |

| `3xx` | Redirection – The client needs to move to another location. |

| `4xx` | Client Error – There is a problem with the client's request. |

| `5xx` | Server Error – The server could not handle the request. |

**1xx – Informational**

| Status Code | Meaning |

|---|---|

| `100` | Continue – The client can continue sending the request. |

**2xx – Success**

| Status Code | Meaning |

|---|---|

| `200 OK` | The request was completed successfully. |

| `201 Created` | A new resource was created successfully. |

| `204 No Content` | The request was successful, but there is no response body. |

**3xx – Redirection**

| Status Code | Meaning |

|---|---|

| `301 Moved Permanently` | The resource has been permanently moved to another location. |

| `302 Found` | The resource is temporarily available at another location. |

**4xx – Client Error**

| Status Code | Meaning |

|---|---|

| `400 Bad Request` | The client's request is invalid. |

| `401 Unauthorized` | Authentication is required, or the credentials are invalid. |

| `403 Forbidden` | The client does not have permission to access the resource. |

| `404 Not Found` | The requested resource was not found. |

**5xx – Server Error**

| Status Code                 | Meaning                                                                  |

| --------------------------- | ------------------------------------------------------------------------ |

| `500 Internal Server Error` | An unexpected error occurred inside the server.                          |

| `502 Bad Gateway`           | The gateway/proxy received an invalid response from the upstream server. |

| `503 Service Unavailable`   | The server is temporarily unable to handle the request.                  |
