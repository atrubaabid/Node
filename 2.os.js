
const os = require('os');

// 1. Returns the operating system platform
console.log("Platform:", os.platform());  
//   win32

// 2. Returns the CPU architecture
console.log("Architecture:", os.arch());
// x64

// 3. Returns the available free RAM in bytes
console.log("Free Memory:", os.freemem() , "in bytes");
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

//Operating system name
console.log(os.type());

//Current user information
console.log(os.userInfo());

// OS version
console.log(os.release());






