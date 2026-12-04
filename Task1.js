// console.log("start")
// setTimeout(() =>{
//     console.log("first callback")
// },3000)
//   for (i=0;i<=50000;i++){
//     console.log("i");
//   }
//   setTimeout(() =>{
//     console.log("Second callback")
// },1000);


function sum(val, callback){
  callback(val)
}
sum(10,
  (sumres)=>{
    console.log(sumres+5);
  }
)
function sub(val, callback){
  callback(val)
}
sum(10,
  (subres)=>{
    console.log(subres-5);
  }
)
function mul(val, callback){
  callback(val)
}
sum(10,
  (mulres)=>{
    console.log(mul*5);
  }
)
function div(val, callback){
  callback(val)
}
sum(10,
  (divres)=>{
    console.log(divres/2);
  }
)