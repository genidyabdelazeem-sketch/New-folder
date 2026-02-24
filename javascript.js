const user ={
    name:"Genidy",
    email:"gebdjs@gmail.com",
    age:21
};
// console.log(user["email"]);
// function add(a,b)
// {
// return a+b;
// }
const add =(a,b)=>{
    return a+b;
}
//arrays
//
const updated ={
    ...user,
    age:55
};
console.log(updated["email"],updated["age"]);