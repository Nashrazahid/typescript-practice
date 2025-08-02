//global execution context 1 promise is resolve 2 promise is reject
//loging aik synchronous code behaviour hota

let sirziapromise = new Promise((res,rej)=>{
return res ("pass out")
})
sirziapromise
.then((status) =>{
    console.log("success")
}).catch((err) =>{
    console.log("failed")
})

const hellopromise = new Promise ((resolve)=>{
    setTimeout(() => {
        resolve("hello,world!");
    },2000)
});
hellopromise.then((message)=>{
console.log(message);
})
const conditionalpromise = new Promise ((resolve,reject)=>{
    const success = Math.random() >0.5
    if(success){
        console.log("success!")
}else()=>{
    console.log("failier")
}})
const myPromise = new Promise ((resolve)=>{
   setTimeout(() =>{
    resolve("my promise")
   },23333)
})
let practice = new Promise ((reject)=>{
    setTimeout(()=>{
        reject('my name')
    },27889)
})
let mynum = 5
const promise = new Promise((resolve,reject)=>{
    setTimeout(() => {
        
     if(mynum === 5){
        resolve("successfull")
    }else{
        reject("fail")
    }
},2000)
})
promise
.then((message)=>{
    console.log("done" + message)
})
.catch((error)=>{
    console.log("sorry" + error)
})
let name1 = 4
const hello =new Promise((resolve,reject)=>{
    setTimeout(()=>{
        if (name1 === 5){
            resolve("sahi")
        }else
          console.log("ghalat")
    },3333)
})
hello
.then(())