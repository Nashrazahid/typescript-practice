function myname3(){
    let name1="nashra"
    let name2="malaika"
    return name2
    
}
console.log("name2")

//function halffryegg():number{
    //let cooked:number = 1 + 1.5 +2
    //console.log (cooked)
   // return cooked}

//const response:number = halffryegg()
//console.log(response)

//parameters and arguments
function halffryegg (egg: number, butter: number , salt:number ):number {
    return egg + butter + salt }
    let response:number = halffryegg (1, 1.5, 2)
    console.log (response)
    
    //dynamic function jo hr jaga use ho saky
    //function Myteachers(teacher1:string,teacher2:string,teacher3:string,teacher4:string){
      //  return teacher1 + teacher2 + teacher3 + teacher4 
    //}
    //const responsee = Myteachers ("asharib","ubaid", "hafsa","naeem")
    //(console.log(responsee);
    function Myteachers(teacher1:string,teacher2:string,teacher3:string){
        return teacher1+teacher2+teacher3
    }
    const responsee =Myteachers("asharib","ubaid","hafsa")
    console.log(responsee)
    function myname(name:string){
        return name
    }
    let name1=myname("nashra")
    console.log(name1)
    
    function chai(water:number,sugar:number,teabag:number,milk:number):number{
        return water+sugar+teabag+milk
    }
    const mychai:number=chai(1,2,1,1)
    console.log(mychai)
    function students(student1:number,student2:number,student3:number){
        return student1+student2+student3
    }
    const no1:number=students(92,68,46)
    console.log(no1)
    function sisters(sister1:string,sister2:string,sister3:string,sister4:string){
        return sister1+sister2+sister3+sister4
    }
    const name5:string=sisters("samra","nashra","ruby","laiba")
    console.log(name5)
    
    function myfriends(){
        let friends:string= ("hina, bisma, dania")
        return friends
    }
    let friend:string=myfriends()
    console.log(friend)
    
    function cozns(){
        let name:string="mahnoor,ramsha,laraib"
        console.log(name)}
    cozns()
    
    function mymarks(){
        let marks:number= (66+89+92)
        return marks
    }
    let marks1:number=mymarks()
    console.log(marks1)
    

//function overload
function hello(message:string):string;
function hello (message:number):number;
function hello (message:any):any{
    return message ;
}
hello("ubaid")
console.log(hello("ubaid"))
//hello(true)kese bhi ek ko follow krna zaroori hy, isme any use kia ja sakta hy
function message(age:string):string;
function message(age:number):number;
function message(age:any):any{
    return age;
}
//message(24)
console.log(message(24))
console.log(message("twenty"))

//general function
function mynames(firstName: string,secondName:string){
    console.log(myname)
}
mynames("nashra","zahid")

//arrow function
let add =(add1 : string,add2: string) =>{

}
//callback function 
function greeting(askname:()=>void){
    console.log("hello","greet")
    askname()
}
function askname(){
    console.log("enter your name")
}
greeting(askname)