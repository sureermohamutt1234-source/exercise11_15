let people = [
    { name: "Ali", age: 22, city: "Mogadishu" },
    { name: "Amina", age: 20, city: "Hargeisa" },
    { name: "Ahmed", age: 25, city: "Kismayo" },
    { name: "Fatima", age: 21, city: "Bosaso" },
    { name: "Hassan", age: 24, city: "Baidoa" }
];

for (let person of people) {      
    for (let key in person) {     
        console.log(key + ": " + person[key]);
    }
    console.log("----------------");
}