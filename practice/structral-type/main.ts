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
   