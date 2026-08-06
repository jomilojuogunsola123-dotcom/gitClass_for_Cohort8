const obj = {
    name : 'Ogunsola Israel',//name is key while ogunsola israel is the value
    gender: "non-binary",
    age: 18,
    complexion: "Dark",
}

let phone = {
    brand: "Samsung",
    model: "Galaxy S22",
    price: 350000
}
phone.color = "Black";
console.log(phone)

let student = {
    name: "Godwin",
    regNo: "C8/001",
    course: "Javascript",
    year: 2024,
    friends: ["Jomi", "Aisha", "Israel"]
}
student.gender = "male";
console.log(student);
student.course = "Node.js";
console.log(student);
delete student.year;
console.log(student)