//  Task 8

let students = [
    {name: "Ali", marks: 80},
    {name: "Sara", marks: 92},
    {name: "Ahmed", marks: 65},
    {name: "Zain", marks: 50}
]


// Map :

let names = students.map(function(student) {
    return student.name
})

console.log(names);

//  For Each :


students.forEach(function(student){
    console.log(student.name + " scored " + student.marks + " marks.")
})

//  bonus 

function findtopper(students) {
    let topper = students[0];

    for(let i = 1; i < students.length; i++){
        if(students[i].marks > topper.marks){
            topper = students[i]
        }
    }
    console.log('Topper: ' + topper.name);
    console.log('Mark:' + topper.marks);
       
}

findtopper(students);

