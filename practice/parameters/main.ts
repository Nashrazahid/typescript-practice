//function default parameter
function greet (name:string="user"){
    console.log(`hello ${name}`)
}
greet ("sir okasha")
function infer (number:number= 92330532){
    console.log(`my number is ${number}`)
}
infer()
function welcomeuser (name:string ="user"){
      console.log(`welcome ${name}`)
}
welcomeuser()

//optional parameter
function greets (name?:string){
    console.log(`hello ${name}`)
}
greets ()
function value(no1?:number){
    console.log(`no of ${no1}`)
}
value(1+2)
//rest parameter
function hellouser(...name:string[]){
    console.log(`hello ${name}`)
}
hellouser("nashra","samra","laiba","ruby")
function sum(...no3:number[]){
    console.log(`sums of ${no3}`)
}
sum(2+4+5+6)
