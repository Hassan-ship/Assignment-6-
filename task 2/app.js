// Task 2

function  checkGrade(marks) {
    if(marks >= 80){
        console.log('A');        
    }else if(marks >= 70){
        console.log('B');
    }else if(marks >= 60){
        console.log('C');
     } else if(marks >= 50){
        console.log('Pass');
     } else {
        console.log('Fail');
        }
} 

checkGrade(85)
checkGrade(72)
checkGrade(55)
checkGrade(30)