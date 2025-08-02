//synchronous programming
console.log("first")
for(let i = 1 ; i <=10 ;i++){
    console.log("third")
}
console.log("second")
console.log("four")
let rollNo = 45
console.log(rollNo)
function info(){
    console.log("laiba")
}
info()
//javascript ka code call stack per jata phir wo console mein print karwata hai statement by statement. pechly 
//statement remove hoty jayengy call stack synchronous code chalta rahega  asynchronous wala function web API per 
//chalajayega jab sab chal jayega phir asynchronous function call back ques mein chala jayega event loop 
// jaga hai wo check karta rehta jab callstack khali ho jaye ga phir wo use call stack per le jayega or 
//wo console karwa de ga
//javascript interperated language hai
//single thread language hai javascript jab tak aik kam mukammal nhi hota dosre per nhi jata
//synchronous sara chaly ga us k baad Asynchronous apne time k hissab se chaly ga


//Asynchronous code
console.log("first")
//built in asynchronous
setTimeout(()=>{
    console.log("second")
}, 3000)
console.log("third") 

setTimeout(()=>{
    console.log("nashra")
},4570)

setTimeout(()=>{
    let myname = "Nashra Zahid"
    console.log(myname)
},9900)

setTimeout(()=>{
    console.log("task complete")
},22222)
setTimeout(()=>{
    console.log("practice")
},5555)

function makepizza(){
    return "your pizza is being prepaared"
}
let makefries = ()=> "your pizza is being prepared"
console.log(makefries(), "table1")

setTimeout(()=>{
    console.log("practice")
},3333)

setTimeout(()=>{
    console.log("7777")
},3333)






















