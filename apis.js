const fs = require("node:fs"); 
const path = require("node:path"); 
const http = require("node:http"); 
const usersPath = path.resolve("./users.json"); 
const port = 3000; 

function readUsers(){ 
    const data = fs.readFileSync(usersPath,"utf-8"); 
    return JSON.parse(data); 
} 

function writeUsers(users){ 
    fs.writeFileSync(usersPath,JSON.stringify(users,null,2)); 
} 

const server = http.createServer((req,res,next)=>{ 
    if(req.method =="POST"&&req.url == "/users"){ 
        let body = ""; 
        req.on("data",(chunk)=>{ 
            body += chunk; 
        }) 
        req.on("end",()=>{ 
            const newUser = JSON.parse(body); 
            const users = readUsers(); 
            const userExists = users.some(user => user.email === newUser.email); 
            if(userExists){ 
                res.writeHead(400); 
                return res.end(JSON.stringify({message:"email is already exists"})) 
            } 
              newUser.id = users.length ? users[users.length-1].id+1:1; 
        users.push(newUser); 
        writeUsers(users); 
        console.log(users); 
         
        res.writeHead(201) 
 
        res.end(JSON.stringify({message:"user created successfully"})) 
        }) 
    }else if(req.method == "PATCH"&&req.url.startsWith("/users/")){ 
         let body = ""; 
        const id = Number(req.url.split("/")[2]);
        req.on("data",(chunk)=>{ 
            body += chunk;}) 
        req.on("end",()=>{ 
            const updates = JSON.parse(body); 
            const users = readUsers(); 
            const userIndex = users.findIndex(user=>user.id === id); 
            if(userIndex == -1){ 
                res.writeHead(404); 
                return res.end(JSON.stringify({message:"user id not found"})) 
            } 
            users[userIndex] = {...users[userIndex],...updates} 
            writeUsers(users) 
            res.writeHead(200); 
            res.end(JSON.stringify(users[userIndex])) 
        }) 
             
    } 
    else if(req.method === "DELETE" && req.url.startsWith("/user/")){ 
    const id = Number(req.url.split("/")[2]) 
 
    const users = readUsers(); 
    const userIndex = users.findIndex( 
    user => user.id === id 
    ) 
    if(userIndex === -1){ 
        res.writeHead(404) 
        return res.end(JSON.stringify({message: "user not found"})) 
 
    } 
    users.splice(userIndex , 1) 
    writeUsers(users) 
 
    res.writeHead(200) 
    res.end(JSON.stringify({message: "User Deleted successfully."})) 
} 
}) 

server.listen(port,()=>{ 
    console.log(`Server is running on http://localhost:${port}`); 
})