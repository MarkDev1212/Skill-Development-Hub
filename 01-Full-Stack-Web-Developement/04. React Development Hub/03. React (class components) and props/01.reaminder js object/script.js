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



 

 class Model extends Car{
      constructor(a,b,c){
        super(a,b);
        this.model = c;
      }
      getInfo(){
        return `This is ${this.age()} years old ${this.model} ${this.name} Car`
      }
 }


  let  toyota = new Model("TOYOTA",2010,"mark2");
  let ford = new Model("ford",2019,"best")

 console.log(`Car name: ${toyota.name}`)
 console.log(`my ${toyota.name} Car is ${toyota.age()} years old`)
 console.log(toyota.getInfo())

 console.log(`Car name: ${ford.name}`)
 console.log(`my ${ford.name} Car is ${ford.age()} years old`)
 console.log(ford.getInfo())

 //array and  object distruction 

 //manual array
 let arr = [12,13,14,15]
 console.log(arr)
 console.log("array 1 is "+ arr[0] )
 console.log("array 2 is "+ arr[1] )
 console.log("array 3 is "+ arr[2] )
 console.log("array 4 is "+ arr[3] )

 let [a,b,c,d] = arr;
 console.log("array 1 is "+ a )
 console.log("array 2 is "+ b )
 console.log("array 3 is "+ c )
 console.log("array 4 is "+ d )


//object distruction 

let student = {
    id: 1,
    department: "cs",
}
console.log("OUTPUT using normal object like student.id")
console.log(`id: ${student.id}`)
console.log(`department: ${student.department}`)

let {id,department}= student;
console.log("OUTPUT using normal object distruction")
console.log(`id: ${id}`)
console.log(`department: ${department}`)





