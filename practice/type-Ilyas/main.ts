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
    cnicno: 244667922
  }
  type ITeacherinfo = {
    name : string,
    age : number,
    experience : number
  }
  let gernalinfo:ITeacherinfo ={
    name: "okasha",
    age:22,
    experience : 3
  },teacher2={
    name :"ubaid" ,
    age:17,
    expereince:3
  },teacher3={
    name:"asharib",
    age: 24,
    experience:4
  },teacher4={
    name: "ameen alam",
    age : 25,
    experience: 5
  },teacher5={
    name: "zia khan",
    age : 61,
    experience: 38
  } 
  console.log(teacher2.name)
  console.log(gernalinfo.age)
  console.log(teacher3.experience)