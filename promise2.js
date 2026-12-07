function orderplaced(val){
    return new Promise((res,rej)=>{
        res("order placed successful...")
    })
}
function dispatched(val){
    return new Promise((res,rej)=>{
        res("order dispatched")
    })
}
function shipping(val){
    return new Promise((res,rej)=>{
        res("Shipping succcessful...")
    })
}
function deliver(val){
    return new Promise((res,rej)=>{
        res("Order delivered successfull...........")
    })
}
orderplaced(10).then((res1) =>{
        console.log(res1)
        dispatched(res1).then((res2)=>{
            console.log(res2)
            shipping(res2).then((res3)=>{
                console.log(res3)
                deliver(res3).then((res4)=>{
                    console.log(res4)
                })
            })
        })
})
    