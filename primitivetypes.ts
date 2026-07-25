let myData; // Type is implicitly 'any'

myData = 10;       // Allowed (number)
myData = "hello";  // Allowed (string)
myData = true;     // Allowed (boolean)

console.log(myData);

let y:number=10;

y=y+1;

console.log(y);//11


let result = null;



console.log(result); //null


result = 10;

console.log(result); //10



let result1 = undefined;



console.log(result1);  //undefined 

result1 = 10;

console.log(result1);  //10


let result2: number | null = null; // Type is explicitly 'number | null' 

console.log(result2); //null

let result3: number | undefined = undefined; // Type is explicitly 'number | undefined'

console.log(result3); //undefined






// let score: number; // Strictly restricted to numbers

// score = 50;        // Allowed!

// score = "high";    // ERROR: Type 'string' is not assignable to type 'number'.



// let age = 25; // TypeScript automatically assumes this is a strict number

// age = "twenty-five"; // ERROR: Type 'string' is not assignable to type 'number'.


