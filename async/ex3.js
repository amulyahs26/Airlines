let p = new Promise(function(resolve,reject){
    let x = 10
    if(x == 0){
    resolve(200)
    }else{
        reject(400)
}
})
p.then(
    function(value){fn2(value)},
    function(error){fn3(error)}
)

function fn2(x){
    console.log("Inside fn2",x)
}

function fn3(x){
    console.log("Inside fn2",x)
}