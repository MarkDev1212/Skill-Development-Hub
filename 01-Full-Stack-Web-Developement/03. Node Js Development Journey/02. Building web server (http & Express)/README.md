Here is the next section formatted as a continuation of your `README.md`. I have preserved your original text and examples, changing only the structure into Markdown headings, lists, links, and code blocks.

# 2. Introduction: Revision on Core Node Modules

## 2.1. Introduction: Revision on Core Node Modules

We have discussed the most common core Node modules in our previous class. It is better to briefly revise what these core Node modules are and what they do in this class before jumping into explaining how we can use them.

### The Most Used Core Node Modules

These are built-in modules and come automatically when we install Node.js.

Here are the most common core Node modules:

- **`fs`:** It is used to handle file and directory/folder system.

  Examples:
  - Creating a folder
  - Accessing and opening a file
  - Editing a file
  - Copying a file
  - Removing a file or a directory
- **`os`:** It provides information about your computer’s operating system.

  Examples:
  - Getting the name of the host computer
  - Getting the right network information of the computer
- **`path`:** It includes methods to deal with file paths.

  Examples:
  - Identify the path of a specific file or folder
  - Identify the path to the root directory
  - Identify the extension of a file
- **`http`:** It creates an HTTP server in Node.js.

  Examples:
  - Ability to receive and handle HTTP requests
  - Manage connections
- **`Events`:** It is used to own and trigger events.

  Examples:
  - Creating your own events
  - Firing events
  - Listening for your own events

### Most Common Core Node Modules

The most common core Node modules covered in this section are:

- `fs`
- `os`
- `path`
- `http`

---

## 2.2. How to Use These Core Node Modules

Please remember to always import (`require`) any core Node module into your local module before you use it.

### A. Getting Detailed Location Information About a File

Use the **`path` Module**.

**Documentation:** [Node.js Path Module](https://nodejs.org/api/path.html)

#### Path Parsing

The method we are going to use often with the path module is the `parse()` method.

The `parse()` method takes some `path` as an argument and returns an object.

The returned object will have these five properties:

- `dir` (string)
- `root` (string)
- `base` (string)
- `name` (string)
- `ext` (string)

**Documentation for `path.parse()`:**

[Node.js path.parse() Documentation](https://nodejs.org/api/path.html#pathparsepath)

#### Example: To Get the Name of Your Current File / Module

**File: `myFirst.js`**

```
// importing path module
const path = require("path");

// use the parse method in path module to get significant elements of the path
const parsedFileName = path.parse(__filename);

// will print name of your file, i.e., myFirst.js
console.log(parsedFileName.name);
```

---

### B. Getting Information from Our Operating System

Use the **`os` module** for that.

**Documentation:** [Node.js OS Module](https://nodejs.org/api/os.html)

#### Example: Let Us Get the Free Memory of the Working Computer

**File: `myFirst.js`**

```
const os = require("os");

const freeRAMinByte = os.freemem();

console.log(freeRAMinByte); // prints free memory in byte
```

---

### C. Dealing with Files

Use the **`fs` module** for that.

**Documentation:** [Node.js File System Module](https://nodejs.org/api/fs.html)

- The `fs` module is one of the most used core Node modules.
- We will learn about the synchronous and asynchronous ways of using modules next week. Let us focus on the main methods for now.

#### Common Methods

**1. `readFileSync()`**

This method lets us read a file that is on the server.

It takes two arguments:

- The file to read
- The encoding method used

**2. `writeFileSync()`**

It takes two arguments:

- The file to write on
- The content to write

#### Example: Reading and Printing a File

Let’s read and print in the console what is written under one of our files in our computer, called `myList.txt`.

**File: `myFirst.js`**

```
var fs = require("fs");

const dataWritten = fs.readFileSync("myList.txt", "utf8");

console.log(dataWritten); // prints the text in myList.txt
```

---

### D. Emitting Events

It is used to own and trigger events.

**Documentation:** [Node.js Events Module](https://nodejs.org/api/events.html)

#### The EventEmitter Class

This is the one class that you use the most in this module.

The `EventEmitter` class provides `on()` and `emit()` methods for binding and triggering events.

There are two methods inside of this class:

**1. The `on()` Method**

It is used to listen for a specific event happening on Node.

**2. The `emit()` Method**

This is what signals the event.

#### Example: Execute a Function When an Event Emits

**File: `myFirst.js`**

```
const EventEmitter = require("events");

const myEmitter = new EventEmitter();

function evangadi() {
    console.log("My first event here!");
}

// When "myEvent" event is emitted, the above callback function will be executed
myEmitter.on("myEvent", evangadi);

myEmitter.emit("myEvent");
```

**Expected Output:**

```
My first event here!
```