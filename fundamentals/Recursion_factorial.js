// let num=1
// function show(){
//     console.log('hi! '+num);
//     num++
//     if(num<10312)
//     show();
// }
// // function abc(){
// //     show();
// // }

// // abc()
// show()





function fact(n){
    if(n==0) 
        return 1;
    else 
        return n*fact(n-1); 
}

let num= 5;
let result = fact(num);

console.log(result);
