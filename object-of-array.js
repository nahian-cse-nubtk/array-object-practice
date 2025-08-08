//there are two interesting things. One is 'object of array' and the other is 'array of array'

const numbers = [1,2,3,4,5,6,7,8];
const players = [{},{},{}];
const employee = [
    {name: 'Shaikh Al Nahian', Age: 27, salary: 30000},
    {name: 'Abdur Rakib', Age: 28, salary: 34000},
    {name: 'Motiur Rahman', Age: 30, salary:40000}
];
// console.log(employee);
console.log(employee[1]);
console.log(employee[1].Age);
console.log(employee[2].salary);

//now we will insert

employee[2].salary=26000;
employee[1].Age = 20;
console.log(employee);

//now we will access them using for..of loop

console.log('now we will access the array using for of');

for(const employe of employee)
{
    // console.log(employe);
    // console.log(employe.salary);
    console.log(employe.name,":",employe.salary);
}
