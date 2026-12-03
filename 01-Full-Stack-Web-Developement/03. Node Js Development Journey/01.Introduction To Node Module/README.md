# 1. Introduction to Node Modules

## 1.1. Getting Started with Node.js (Installing and Running Our Script on Node)

### Understanding Modules to Master Node

Modules are the main thing that you need to understand if you want to do anything using Node.

To understand what modules are, we need to first understand these:

- What is meant by a modular structure
- Why a modular structure is needed
- How modules are structured
- How are modules used
- How are modules created and included

Let us go through the above concepts one by one to understand modules.

---

## 1.2. What Is Back-End Development?

- In this class, we will discuss how to use Node.js as a back-end framework. Let us revise our knowledge of backend development first.

- **Backend development (also known as server-side development):** It is the development of the logic/code that receives requests from the clients/browsers and contains the logic to get the appropriate data from the database and send the data back to the clients/browsers. The back-end development also includes the database, which includes the logic written to store data into the database for the website.

- **Backend:** It is part of the website that the users do not see, which contains behind-the-scenes activities that occur when performing any action on a website. It focuses primarily on databases, backend logic, APIs, and servers. That is why it is called a backend.

- **Examples of backend processes:** These processes include processing an incoming webpage request and running a server-side script to generate HTML, accessing data (such as an article) from a website’s database using SQL queries.

- **Your major responsibilities as a backend developer** are building server-side script/logic for a website, writing queries to store or retrieve data from a database, and organizing and managing communications between browser and server through the TCP/IP network.

- **Node as the backend Framework:** The framework we chose to handle backend development is the Node.js framework.

---

## 1.3. Modular Structure: Avoiding Problems of Global Namespace Collision

### Modular Structure

Modular structure is a general design principle, not special to Node or programming languages.

### Modular Design

It is a design theory and practice that subdivides a system into smaller parts called modules, which can be independently created, modified, replaced, or exchanged between different systems.

### Advantages of Modular Design

- **Separation of concerns:** A modular structure allows different parts of a design to be developed and improved independently of the other parts.

- Instead of starting from scratch, a complex system can be built by bringing together multiple pieces with specific functionality.

  **Example:** Car manufacturers that follow the modular design principle can only focus on assembling the pieces together in a way that they think best fits the customer's demand.

- Reusing independently created parts/designs for other projects is possible.

- The pieces/modules are developed independently.

  **Example:** A company producing the engine of a car is only focused in producing the best engine only.

### Why Is a Modular Structure Needed in Node.js?

To solve the problem of global name-space collisions.

#### Problem of Global Name-Space Collisions

- **Namespace:** Namespace is basically the place/space where the name of a variable or function is accessible.

- **Name collision:** Name collision is the accidental overriding of the value of a variable/function because the same variable/function name is used in different places.

#### Name Collision in JavaScript

In JavaScript, using the same variable name or function name in a space will override the first/earlier function/variable and return the value of the latest if we use the same variable/function name in our JavaScript file. However, we can use different name-spacing ways in JavaScript to escape the collision while using the same variable or function name.

**Example 1:**

```javascript
var eat = () => {
    console.log("Kebede ate");
};
```

**Example 2:**

```javascript
var eat = () => {
    console.log("Hana ate");
};

eat(); // This will print “Hana ate” by overriding the function under Example 1
```

- Whatever we write in JavaScript becomes the properties of the global window object. This window object is our global namespace.

**Example:**

```javascript
var a = 3;

console.log(window);
// You will see our variable “a” and its assigned value under the window object.

console.log(window.a);
// will print 3. This means our var “a” has now become one of the properties of the window object.
```

- If we want to use the same variable or function name more than once in the window object space, there will be a naming collision, which will result in overriding the earlier function/variable.

  We have learned under phase 2 that there is a variable scoping method in JavaScript whereby the rule is that variables declared inside of a function are only available inside of that function.

  Other than this very limited measure JavaScript takes to avoid collision, it does not have a default mechanism to avoid name collisions fully. However, we can create measures to avoid name collisions in JavaScript.

### Ways to Avoid Name Collisions in JavaScript

#### 1. Creating a Namespace Using a Global Object

Do you remember the `eat()` functions we used above? Now, let us create a global object containing the functions as properties of this object.

We use this object to restrict the functions from polluting the global window environment.

Let us create a global object for the `eat()` functions we used above as an example:

**Example 1:**

```javascript
var Kebede = {
    gender: "male",

    eat: function () {
        console.log("Kebede ate");
    },
};
```

**Example 2:**

```javascript
var Hana = {
    gender: "female",

    eat: function () {
        console.log("Hana ate");
    },
};

Hana.eat(); // prints “Hana ate”
Kebede.eat(); // prints “Kebede ate”
```

- The above 2 functions are not accessible outside of their respective objects. That is why we can use this name spacing method to hide our function/code.

#### 2. Wrapping Your Code Inside Braces

**Example:**

```javascript
(eat = () => {
    console.log("Kebede ate");
})
```

**Example:**

```javascript
(eat = () => {
    console.log("Hana ate");
});

eat(); // This will print both “Kebede ate” and “Hana ate”
```

#### 3. Using the IIFE (Immediately Invoked Function Expression) Way

This is wrapping variables/functions inside of another function to limit the scope of these variables and functions to a local scope.

#### 4. Modularity

Here, you will set up local variables/functions using modules where these variables/functions are treated local to the modules.

Let us discuss IIFE and modularity in the next section.