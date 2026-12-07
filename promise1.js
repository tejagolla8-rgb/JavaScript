function sum(val){
    return new Promise((res,rej)=>{
        res(val+5)
    })
}
function sub(val){
    return new Promise((res,rej)=>{
        res(val-5)
    })
}
function mul(val){
    return new Promise((res,rej)=>{
        res(val*5)
    })
}
function div(val){
    return new Promise((res,rej)=>{
        res(val/5)
    })
}
// sum(10).then((res) => console.log(res));
// sub(10).then((Subres) => console.log(Subres));
// mul(10).then((mulres) => console.log(mulres));
// div(10).then((divres) => console.log(divres));

sum(10).then((sumres) =>{
        console.log(sumres)
        sub(sumres).then((subres)=>{
            console.log(subres)
            mul(subres).then((mulres)=>{
                console.log(mulres)
                div(mulres).then((divres)=>{
                    console.log(divres)
                })
            })
        })
})
    
   