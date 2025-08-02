// //intersection
type ITeacher ={
    experience :number,
    rollno : number}
    type IStudent ={
      name :string,
      rollno:number
    }
    type intersection = IStudent & ITeacher
  let teacher: intersection ={
    name : "okasha",
    rollno : 35,
    experience: 3
}
type Ifriend ={
  name : string
  age:number
  qualification:number
}
type Isister={
  name:string
  age :number
}
type intersect =Ifriend & Isister
let sister : intersect={
  name :"laiba",
  age: 19,
  qualification: 12
}
console.log(sister)
