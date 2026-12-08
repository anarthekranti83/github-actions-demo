
const fs = require("fs");

const files = [
    "index.html",
    "style.css",
    "script.js"
];

files.forEach(file => {
    if (!fs.existsSync(file)) {
        console.error("Missing file: " + file);
        process.exit(1);
    }
});

console.log("All tests passed successfully!");
