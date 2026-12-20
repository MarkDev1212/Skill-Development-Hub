function Person(name,age){
     this.name = name;
     this.age = age;
     this.great = ()=> {
        console.log(`my name is ${this.name} and i am ${this.age} years old.`)
     }
}

function Student(name, age, school){
    Person.call(this,name, age);
    this.school =school;
    this.study = ()=>{
        console.log(`${this.name} is studied at ${this.school}` )
    }
}
// Student.prototype = Object.create(Person.prototype)
// Student.prototype.constructor = Student;


let abebe = new Person("abebe",20)

console.log(abebe)
console.log(abebe.name)

console.log(abebe.great())

let kebede = new Student("kebede", 23, " university of Gondar")
kebede.study()
console.log(kebede)


class Car {
    constructor(name ,year){
           this.name = name ;
           this.year = year;
    }
    age(){
      let date = new Date()
      return date.getFullYear() - this.year
}

}


 let  toyota = new Car("TOYOTA",2010);

 console.log(`Car name: ${toyota.name}`)
 console.log(`my ${toyota.name} Car is ${toyota.age()} years old`)
 