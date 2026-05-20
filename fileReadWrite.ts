import * as fs from 'fs'

function readfromfile()
{
    try{
    fs.readFile('employees.json','utf-8', (err,data)=>
    {
        if(err){
            console.log(err)
        }
        else{
            console.log(data)

        }
    })
}catch(error)
{
    console.error("error while reading file ", error)
}
}

//readfromfile();

function writeToFile()
{
const data = JSON.stringify({
employees: [{ id: 12, name: "thirdname", position: "tester2", dept: "disability"},
{ id: 13, name: "fourthname", position: "supervisor", dept: "admin"}
]

},null,2)

fs.writeFile('employees.json',data,'utf-8', (err)=>{
     if(err){
            console.log(err)
        }
        else{
            console.log("File writing completed")

        }
})
}

writeToFile();

readfromfile();
