// # 8. Named Exports and Default Exports

function add2(a, b) {
    return a + b
}

let myname = "atruba";

module.exports = { add2, myname }