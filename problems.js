
const fs = require("node:fs")
const path = require("node:path")
const event = require("node:events");
const os = require("node:os")
const { error } = require("node:console");
const eevent = new event;
//1
//=======================================================
// console.log(`File:${__filename}, Dir: ${__dirname}`)
//2
//=======================================================
// function getFileName(filePath) {
//     const parts = filePath.split("/");
//     return parts[parts.length - 1];
// }
// console.log(getFileName("/user/files/report.pdf"));
//3
//=======================================================
// function buildPath(file) { 
//         return `${file.dir}/${file.name}${file.ext}`; 
// }
//4
//=======================================================
// function GetFileExtension(filePath) {
//     console.log(path.extname(filePath))}
// GetFileExtension(" /docs/readme.md");   
//5
//=======================================================
// function GetFilePathP(filepath){
//     console.log(path.parse(filepath));
// }
// GetFilePathP("/home/app/main.js")
//6
//=======================================================
// function isAbs(filepath){
//     console.log(path.isAbsolute(filepath))
// }
// isAbs("/home/user/file.txt")
//7
//=========================================================
// function fileJoin(){
//     console.log(path.join("src", "components", "App.js"));
// }
// fileJoin();
//8
//==========================================================
// function RPath(rfilepath){
//     console.log(path.resolve(rfilepath));
// }
// RPath("./problems.js");
//9
//==========================================================
// function JoinPaths(path1,path2){
//     console.log(path.join(path1,path2));
// }
// JoinPaths("/folder1","folder2/file.txt");
//10
//========================================================
// function dfile(filepath){
//     fs.rm(filepath);    
// };
// dfile("C:/JS_Course/test.txt");
//11
//======================================================
// function mfile(path){
//     fs.mkdirSync(path);
// }
// mfile("./joe");
//12
//======================================================
// eevent.on("start",()=>{
//     console.log("Welcome event triggered!");
// })
// eevent.emit("start");
//13
//=======================================================
//14
//========================================================
// console.log(fs.readFileSync("./notes.txt","utf-8"));
//15
//========================================================
// fs.writeFile("notes.txt","saved",(error)=>{
//     if(error){
//         console.log(error);
//     }
// })
//16
//=======================================================
// fs.exists("./notes.txt",()=>{
//     console.log("file excists");
    
// })
//17
//=========================================================
// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }

// console.log(getSystemInfo());
//18
// //=========================================================
// const stream = fs.createReadStream("./big.txt");
// stream.on("data", (chunk) => {
//     console.log(chunk.toString());
// });
//19
//=============================================================
// const readStream = fs.createReadStream("./source.txt");
// const writeStream = fs.createWriteStream("./dest.txt");
// readStream.pipe(writeStream);
// writeStream.on("finish", () => {
//     console.log("File copied using streams");
// });
//20
//============================================================
