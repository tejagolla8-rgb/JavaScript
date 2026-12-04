//payment gateway (Like UPI)

function openUpi(callback){
    callback("Open Any UPI App");
}
function ScanQR(callback){
    callback("Enter number or Scan UPI QR ");
}
function EnterAmount(callback){
    callback("How much do you want pay, Enter that Amount");
}
function EnterUpiPin(callback){
    callback("Enter UPI Pin to make a payment");
}
function clickonTickMark(callback){
    callback("Payment done successfully......");
}

openUpi((step1)=>{
    console.log(step1)
         ScanQR((step2)=>{
            console.log(step2)
                EnterAmount((step3)=>{
                    console.log(step3)
                        EnterUpiPin((step4)=>{
                            console.log(step4)
                                    clickonTickMark((step5)=>{
                                        console.log(step5)
                                    })
                        })
                })
        })
})
