function sum(x,y){
    // if (typeof x == "undefined" && typeof y == "number")
    if (x.constructor == "number" && y.constructor == "number")
    return x+y;
}
console.log(sum(10,20));
console.log(sum(new Number(10),20));

x = 10; 