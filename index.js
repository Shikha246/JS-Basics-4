// Example 1

const outerFunction =() =>{
    let outerVariable = "Red";

    const innerFunction =() =>{
        console.log(outerVariable);

    }
    return innerFunction;
}

let myFunc = outerFunction();
myFunc();

// Example2

const outFunc= () =>{
    let count =0;
    const innerFunc= () =>{
        count++;
        console.log(count);
    }
    return innerFunc;
}
let counterFunc = outFunc();
counterFunc();
counterFunc();
counterFunc();