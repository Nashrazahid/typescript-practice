const myProperties: {
    name: string;
    age: number;
    address: string;
    rollno: number;
  } = {
    name: "nashra",
    age: 24,
    rollno: 15156,
    address: "karachi",
  },
  cities: { country: string; city: string; postal: number } = {
    country: "pakistan",
    city: "karachi",
    postal: 11228,
  };
console.log(myProperties);
console.log(myProperties.age);
console.log(myProperties["rollno"]);

let userPrompt = "name";
console.log(myProperties[userPrompt]);

const mysister = {
  name: "ruby",
  age: 21,
  address: {},
  country: "pakistan",
  city: "karachi",
  rollno: 12345,
};

//union litreals
let rollno1: string | Number | boolean;
rollno1 = "PIAIC-198765";
rollno1 = 123455678;
rollno1 = false;
console.log(rollno1);

const myInfo: { name: string; class: string; age: number; rollno: number } = {
    name: "nashra",
    class: "BA",
    age: 24,
    rollno: 22335,
  },
  moreInfo: {
    address: string;
    city: string;
    country: string;
  } = {
    address: "house 4 ,street RK",
    city: "karachi",
    country: "pakistan",
  };

  const student :{name:string, class:number,rollno:number}={
    name: "tabinda",
    class: 8,
    rollno: 32445
  },marks:{english:number,math:number,urdu:number}={
    english: 55,
    math:65,
    urdu:48
  }
  console.log(myInfo.name)
  console.log(moreInfo.city)
  console.log(student)
  console.log(student.name)
  console.log(marks.english)

  //type alliyas
  type IStudentInformation ={
    name: string,
    age :number,
    cnicno: number
  }
  let generalInformation:IStudentInformation ={
    name :"Nashra",
    age :24,
    cnicno: 24241568
  },student2={
    name:"ramish",
    age:17,
    cnicno: 244667922
  },student3={
    name:"ruby",
    age:21,
    cnicno: 244667922}
  
  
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
 //literal type
type Icecreamflavor = "chocolate"| "vanila"|"strawberry"
let ice_cream : Icecreamflavor = "vanila"
console.log (ice_cream)
//structural type
//fresh object
//steal object

let ball = {
 diameter : 10,
}
let sphare = {
 diameter : 20,
}
let tube = {
 diameter : 30,
 length : 35,
}

ball = sphare
sphare = ball
console.log (ball)
console.log (sphare)
//ball 
ball = tube 
console.log (ball)
console.log (sphare)
console.log (tube)

let info ={
name:"nashra",
age :21

}
let bio ={
  name:"laiba",
  age: 24
}
info = bio
console.log(bio)
console.log(info)
























