
// Constructor function 

// function person(){
//     this.name = "rahul";
//     this.FavColor = "white";
//     this.age = 26;
// }

// let user = new person();
// console.log(user);

// custom Constructor function
function person(naam,Color,umar){
    this.name = naam ;
    this.FavColor = Color ;
    this.age = umar ;
}

let user = new person("rahul","white",26);
console.log(user);