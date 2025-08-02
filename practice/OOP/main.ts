//aik functional programming hoti or aik oop . bare project banane k liye oop use hota hai .aik class banty hai phir us k 
// base per hum 200 k qareeb object bana sakty hai class aik blue print hai or ye type mein define hota.class
// as a type bhi use hoti hai 
// teen chezo per bsed hota hai class 1)properties 2)method or 3)constructor
//encapsulation : aik chez mein bohat kuch samaya hua hai lakin har chez ka acess sapecific logo ko hai
// es mein kuch public kuch private kuch protective modifier public class k bahir acessable hai 
//s or private sirf mere liye class k bahir acessable nhi hai
// or protective sepecific logo k liye
//blue print: class
//inheritance : warasat ki tarha hai
//properties
class Student{
    name:string
    age:number
    constructor(name:string,age:number){
        this.name = "nashra"
        this.age = 24
    }
//ye method can program kind of funtion hai lakin function  nhi hota hai 
//COnstructor ko call nhi karna parta
    canProgram():void{
        console.log("this student can program")
    }
}
let s1:Student = new Student("nashra",24)
s1.age= 17
s1.name= "ramish"
s1.canProgram()//call nhi karengy tou nhi ayega
console.log(s1)
//phely mwthod print hoga phir properties


const mycar ={
    brand:"toyota",
    model:"corola",
    year:"2024",
displaydetails : function(){
    return`brand ${mycar.brand}
           model ${mycar.model}
           year ${mycar.year}`
}}
console.log(mycar.displaydetails())


class Car {
private    brand="toyota"
private    model="corola"
private    year=2024
    constructor(brand:string,model:string,year:number){
        this.brand = brand
        this.model = model
        this.year = year
    }
  displaydetails(){
    return `brand ${this.brand}
            model${this.model}
            year ${this.year}`
    }
    getmodel (): string{
        return this.model;
    }
}
const cars = new Car("honda","civics",2022)
console.log(cars)
abstract class Takephoto {
    filter: string 
    brust: number 
         constructor(filter:string,brust:number){
        this.filter = filter
        this.brust = brust
    }
}
class Instagram extends Takephoto{
    reel:number 

        constructor(filter: string, brust: number,reel :number){
            super(filter,brust)
            this.reel = reel
            }
        }
//inheritance
let laptop = new Instagram("day time",3,6)
console.log(laptop)


class Personalinfo{
public name:string
private   age:number
public    experience:number
    constructor(name:string,age:number,experience:number){
        this.name = name
        this.age= age
        this.experience = experience
    }
    //is se private value update hogi ye sirf class k ander hoga 
    set updateAge(udpage:number){
        this.age = udpage
    }
   get():number{
    return this.age
   }
}
let Idata = new Personalinfo ("nashra",24,2)
console.log(Idata)
//Idata.updateAge = 25
console.log(Idata)

