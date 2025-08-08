const fruits = ['Apple','bananna','orange','watermelon','Daav'];

for(let i = 0; i<fruits.length; i++)
{
    console.log('fruit:'+fruits[i]);
}
// amra aikhane loop calai index gula dia array er value gula print korlam

const numbers = [12,14,16,18,20,22,24,28,30,32];

for(let j = 0; j<numbers.length; j++)
{
    console.log('number :',numbers[j]);
}

//let we acces the array using while loop

let k =0;

while(k<numbers.length)
{
    console.log('num :',numbers[k]);
    k++;
}

const prices = [40,70,55,90,44,53,42,21];

let n = 2;
while(n<prices.length)
{
    console.log('price: ', prices[n]);
    n++;
}