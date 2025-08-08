let price = 25;
let comp_price = price;
//coppied price
console.log(price);
console.log(comp_price);

// this copy is possible successfully..here is no reference transferred,only value transfeered

//see this type of copy in the array

const product = [25,23,34];
const compet_product = product;
//In this coppied case,the full array will not go into new variable, only the reference will be change.
compet_product[0] =15;

product[1] = 55;
console.log(product);
console.log(compet_product);
// this way for the array copy into a variable will not be happen..we have to try another way. Now we will see it.......

const product_prices =[23,44,35,45];
const product_copied =[];

for(const product_price of product_prices)
{
    product_copied.push(product_price)
}

product_prices[1]=43;
product_copied[3]=46;


console.log(product_prices);
console.log(product_copied);

//another way to copy an array into variable

const numbers = [1,2,3,4,5,6,7,8];
numbers[2] =7;
const new_numbers = Array.from(numbers);

new_numbers[4] = 9;


console.log(numbers);
console.log(new_numbers);

//another way to copy an array into a variable using concut with faka array

const new1_numbers = [].concat(numbers);
new1_numbers.push(8);
console.log(new1_numbers);

//another way to copy

const new2_numbers = [...numbers];

new2_numbers.push(9);
console.log(new2_numbers);