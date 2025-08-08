//now we will learn the use of sort() function

const numbers = [9,5,2,1,3,5,6,5];

// console.log(numbers);

numbers.sort();
console.log(numbers);

// this system will will work with in the number 0 to 9
//there is a problem that at the time of sort the sort() function compare number as string
//but this ok for the string
const friends = ['sakib','rakib','akib','sojib','rajib','durjoy'];

friends.sort();
console.log(friends);

const age = [1,50,30,2,28,15,13];

age.sort();
console.log(age);
// [
//    1, 13, 15, 2,
//   28, 30, 50
// ] this result will show...for the issue of comparing string

// we can sove the issue using a system

const sorted_age = age.sort(function(a,b)
{
    return a-b;
});
console.log(sorted_age);

const sorted_age_desc=age.sort(function(a,b){return b-a});
console.log(sorted_age_desc);