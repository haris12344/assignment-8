let shoppingList = [
    "Milk",
    "Eggs",
    "Bread",
    ["Apples", "Bananas", "Oranges"],
    ["Potatoes", "Tomatoes", "Onions"]
];

console.log("First item is : ", shoppingList[0]);


shoppingList.push('Carrots');
console.log("Adding carrot using Push function: ", shoppingList); 


console.log("Before pop function:" , shoppingList); 
shoppingList.pop();
console.log("After pop function:" , shoppingList); 


console.log("Before splicing:" , shoppingList);            
shoppingList[4].splice(1,2,"Cucumbers","Bell Papers");
console.log("After Splicing: ", shoppingList);      


let student = {
    name: "Amit",
    age: 20,
    grade: "A",
    address: {
        street: "123 Main St",
        city: "Anytown",
        country: "India"
    }
};


console.log("Student name is :" , student.name);

student.phone="123-456-7890";
console.log("Adding phone number:" , student);


console.log("Before removing student grade:", student); 
delete student.grade;  
console.log("After removing student grade", student);  

student.age=21;
console.log("Modified age: ", student);

//conditional statement 1

let number = -102;
if(number > 0){
    console.log("Positive");
}
else if(number < 0){
    console.log("Negative");
}
else{
    console.log("Zero")
}

//conditional statement 2

let grade = 67;
if(grade >= 90 && grade <= 100){
    console.log("A");
}
else if(grade >= 80 && grade <= 89){
    console.log("B");
}
else if(grade >= 70 && grade <= 79){
    console.log("C");
}
else if(grade >= 60 && grade <=69){
    console.log("D");
}
else if(grade < 60){
    console.log("F")
}

//conditional statement 3

let str = 'ANYTHING';
if( str != ''){
    console.log("Truthy");
}
else{
    console.log("Falsy");
}