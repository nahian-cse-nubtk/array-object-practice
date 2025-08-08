const numbers = [1,2,3,4,5,6];
const reversed = [];

for(let i =0; i<numbers.length; i++)
{
    // console.log(numbers[i]);

    reversed.unshift(numbers[i]);
}
console.log(reversed);

//decreasing system and push system
const rev = [];
for(let k = numbers.length-1; k>=0; k--)
{
    rev.push(numbers[k]);
}
console.log(rev);

//now we will use for...of to reverse the array

const revv = [];
for(let num of numbers)
{
    revv.unshift(num);
}
console.log(revv);

//now we will see the shortcut system of reverse using reverse() function

numbers.reverse();
console.log('reversed array using function');
console.log(numbers);