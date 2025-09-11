async function fn(){
    let p = new Promise(function(resolve, reject){
        
        setTimeout(function(){
            console.log("Inside settimeout function")
            resolve("OK")
        },5000)
    })

var t = await p
console.log("End of Program", t)
}


fn()