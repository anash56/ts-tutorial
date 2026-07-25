
//literals

let direction:"north" | "south" | "east" | "west"; 

direction="north";

console.log(direction);


//enums
enum size{
    small=100,
    medium,
    large
}

let x: size =size.medium;

console.log(x);


enum Direction{
    Up="UP",
    Down="DOWN",           
    Left="LEFT",
    Right="RIGHT"
}

let description: Direction=Direction.Up;

console.log(description);