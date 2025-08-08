const numbers = [1,2,3,4,5,6];
const tournament_runs = [ [],[],[],[] ];
//2D array
const exam_mark =[
    [98,77,66,34,23,11],
    [34,21,44,32,78,99],
    [22,23,45,67,99,11]
];


// console.log(exam_mark);

console.log(exam_mark[1]);
const first_class_mark = exam_mark[0];
console.log(first_class_mark);

//access the 2D array element

console.log(exam_mark[0][1]);
console.log(exam_mark[1][1]);
console.log(exam_mark[1][2]);
console.log(exam_mark[1][3]);

//now we will pop an element from an array

exam_mark[0].pop();
exam_mark[0].push(22);
console.log(exam_mark);

for(marks of exam_mark)
{
    for(mark of marks)
    {
        console.log('Every Mark:',mark);
    }
}
