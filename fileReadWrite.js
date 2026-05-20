"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
function readfromfile() {
    try {
        fs.readFile('employees.json', 'utf-8', function (err, data) {
            if (err) {
                console.log(err);
            }
            else {
                console.log(data);
            }
        });
    }
    catch (error) {
        console.error("error while reading file ", error);
    }
}
//readfromfile();
function writeToFile() {
    var data = JSON.stringify({
        employees: [{ id: 12, name: "thirdname", position: "tester2", dept: "disability" },
            { id: 13, name: "fourthname", position: "supervisor", dept: "admin" }
        ]
    }, null, 2);
    fs.writeFile('employees.json', data, 'utf-8', function (err) {
        if (err) {
            console.log(err);
        }
        else {
            console.log("File writing completed");
        }
    });
}
writeToFile();
readfromfile();
