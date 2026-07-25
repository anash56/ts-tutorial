const arr = [{ name: 'Alice' }, { name: 'Bob' }, { name: 'Charlie' }];

//const el=arr.pop().name; this will throw an error if arr is empty,
//  because pop() will return undefined and accessing name on undefined will cause a runtime error.

const el=arr.pop()?.name //The optional chaining operator (?.) allows you to safely access 
//the name property even if pop() returns undefined. If arr is empty, el will be undefined instead of throwing an error.
console.log(el);// cahrlie


const arr1=[[{name:"tim"}]];

const ele=arr1.pop()?.pop()?.name; //The optional chaining operator (?.) allows you to safely access


//If you only used one pop like this: const ele = arr1.pop()?.name;
// The first pop returns the array [{name: "tim"}].
// Arrays do not have a .name property, so ele would be undefined.

console.log(ele); // Output: "tim"


// const ar:number[]=[];

// const ele1=ar.pop()!.name; //this gives an error because ar is empty and pop() returns undefined, and you cannot access name on undefined.
//The non-null assertion operator (!) tells TypeScript that you are sure that the value is not null or undefined.

const arr2=[[{name:"tim"}]];

const ele2=arr2.pop()!.pop()!.name; //bang operator (!) is used to assert that the value is not null or undefined.

console.log(ele2); // Output: "tim"