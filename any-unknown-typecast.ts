let x:any=10;

console.log(x.length);//undefined



let y:unknown=10;

// y=y+1; 

// console.log(y);ERROR: Object is of type 'unknown'.


// you can handle unknown using 2 ways. 1st way is type assertion

if(typeof y === "number") {
    y=y+1;
    console.log(y);
}

else {
    y=y+" anash";
    console.log(y);
}

//2nd way is type casting

let z:unknown=10;
const result =z as number + 1;

console.log(result);
