//TYpe of error
//SyntaxError
/*
let add = 2+3-(4+5;
  console.log(add)
*/
  //Reference Error
/*
let myName = "Jomiloju"
console.log(name)
*/
//type Error
/*
let myName = "Jomiloju"
console.log(name.length())
*/

//try-catch let's your programs handle error gacefully
/*
try{
    let result = 10/0;
    console.log(result);
    console.log(name);
    console.log("This Line will Not run.");
}catch(error){
    //THis will Run ONLY if something goes wrong
    console.log("An Error Occured: "+ error.message)
}

console.log("The program Continues here")

*/

/*
function loadUserData(UserId){
    console.log("Starting to load data....");
    try{
        if(UserId <=0){
            throw new Error("User ID must be greater than 0")
        }
        console.log("data Loaded for User: "+ UserId);
    }catch (error){
        console.log("Failed: "+ error.message);
    }finally{
        console.log("Loading Complete. Closing Connection");//Finally always run irrespective of the outcome

}

loadUserData(5);
loadUserData(-1);

*/

function registerStudent(name, age){
    try{
        if(!name){
            throw new Error("Name cannot be empty");
        }
        if(age < 16 || age > 60){
            throw new Error("Age must be between 16 and 60. Got: " + age)
        }
        console.log("Student Registered: " + name + ", Age: "+ age);
    }catch (error){
        console.log("Registration Failed " + error.message)
    }
}
registerStudent("Bola Okafor", 22);
registerStudent("", 22);
registerStudent("Israel", 12);