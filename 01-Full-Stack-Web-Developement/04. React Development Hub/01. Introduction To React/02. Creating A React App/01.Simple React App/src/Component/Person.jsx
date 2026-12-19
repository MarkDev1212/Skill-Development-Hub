function Person(name , age ){
       this.name = name;
       this.age = age;
}
  Person.prototype.showAge = function(){

   return `age is ${this.age}`

  }
 const personOne = new Person("Chala", 33);
 console.log(personOne.showAge());
 export default Person;