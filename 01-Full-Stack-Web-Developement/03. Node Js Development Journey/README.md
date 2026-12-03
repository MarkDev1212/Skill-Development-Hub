# 2. Introduction to Node.js

## 2.1 How Does a Local Static Web Page Work?

### Prerequisites to Understand Node.js

Before learning Node.js, we first need to understand why Node.js was created and what problem it solves.

To understand why Node.js is necessary, we must first understand how websites work.

Once we understand how websites work, it becomes much easier to understand:

- Why Node.js is useful.
- What problems Node.js solves.
- What Node.js allows developers to do.
- How Node.js helps us build backend applications.

Let's first understand all the steps involved in making a website work.

---

## 2.2 How Does a Website Work?

### 1. What Is a Webpage?

**Definition:**

A webpage is a document written using HTML (HyperText Markup Language) that can be displayed and viewed in a web browser.

The main purpose of a webpage is to display information in a well-organized and visually meaningful way so that users can easily understand it.

For example, a webpage can display:

- Text and paragraphs.
- Images and videos.
- Links.
- Tables.
- Forms.
- Buttons.

**Example:** A webpage on the Evangadi website.

### 2. Webpage vs. Web Application vs. Desktop Application

These three concepts are related, but they have different purposes and characteristics.

#### A. Webpage

A webpage is an HTML document displayed in a web browser.

It can contain text, images, links, and other content.

Example:
- An informational page on the Evangadi website.

#### B. Web Application (Web App)

A **web application** is software that users access through a web browser to perform specific tasks.

Web applications commonly communicate with remote servers to retrieve, store, and process data.

Examples:

- Facebook
- Gmail
- Google Docs
- Online banking applications

For example, when you log in to Facebook, your account information is retrieved and processed through remote servers.

#### C. Desktop Application

A **desktop application** is software designed to run directly on a computer's operating system.

Unlike traditional web applications, desktop applications are installed and executed locally on a computer.

Examples:

- Adobe Photoshop
- Microsoft Word
- Visual Studio Code
- VLC Media Player

Desktop applications generally do not require a web browser to operate, although some may require an internet connection for certain features.

### Comparison

| Feature | Webpage | Web Application | Desktop Application |
|---|---|---|---|
| Main purpose | Display information | Perform interactive tasks | Perform computer-based tasks |
| Access | Web browser | Web browser | Installed application |
| Internet | Not always required | Often required | Not always required |
| Data storage | Can use local or remote resources | Commonly uses remote servers | Can use local storage or remote servers |
| Example | Informational website page | Gmail | Photoshop |

---

## 2.3 The Browser (Web Browser)

### What Is a Browser?

A **web browser** is software that retrieves web resources, processes them, and displays web content to users.

Examples of web browsers include:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari
- Opera

A webpage is essentially a document containing HTML markup. However, HTML source code is not normally what users want to read directly.

We need software that understands HTML and turns it into a meaningful visual representation.

That software is called a **web browser**.

A browser is made up of different internal components and software that work together to display and run websites.

### Why Do We Need a Browser?

The main role of a web browser is to process web documents and display them in a human-readable and interactive format.

For example, consider this HTML code:

```html
<h1>Welcome to My Website</h1>
<p>This is my first webpage.</p>
```

Without a browser, this is simply HTML source code.

When the browser processes it, users see:

- A large heading: Welcome to My Website.
- A paragraph: This is my first webpage.

The browser makes the HTML document visually meaningful.

### Browser Rendering

**Browser rendering** is the process through which a browser processes HTML, CSS, and other resources to create the visual representation of a webpage on the screen.

In simple terms:

Browser rendering means converting webpage code into the visual page that users see and interact with.

The rendering process involves several steps:

1. The browser retrieves the HTML document.
2. It parses the HTML and creates the DOM (Document Object Model).
3. It processes CSS and calculates the styles.
4. It determines the layout of webpage elements.
5. It paints and displays the content on the screen.

JavaScript can also modify the DOM and CSS, causing the browser to update what users see.

---

## 2.4 Why Do Texts in a Webpage Need to Be Tagged With HTML?

HTML stands for **HyperText Markup Language**.

HTML provides tags that describe the structure and meaning of webpage content.

For example:

```html
<h1>My Website</h1>

<p>Welcome to my website.</p>

<button>Click Me</button>
```

Here:

- `<h1>` defines a main heading.
- `<p>` defines a paragraph.
- `<button>` defines a clickable button.

HTML tags help browsers understand how different parts of a document should be structured and displayed.

Without HTML markup, a browser would not have the same structural information about the document.

---

## 2.5 How Does a Browser Locate a Local HTML File?

When an HTML file is saved on your local computer, the browser needs to know where that file is located.

We provide this location through the browser's address bar.

The location is represented using a URL (Uniform Resource Locator).

For a local file, the browser can use a local file URL that points to the HTML document.

Example of a file path:

```text
/Week-1/clock/index.html
```

A browser may represent the local file location as:

```text
file:///Week-1/clock/index.html
```

The exact path depends on the operating system and where the file is stored.

For example, on Windows:

```text
C:\Users\FOUR____STARS\Documents\MyWebsite\index.html
```

On Linux:

```text
/home/mark/Documents/MyWebsite/index.html
```

The browser uses the supplied location to find and open the HTML document.

### Browser's Address Bar

The **address bar** is the input field located at the top of a web browser where users enter a URL or search query.

For example:

```text
file:///C:/Users/FOUR____STARS/Documents/MyWebsite/index.html
```

When you enter a valid local file URL:

1. The browser receives the location.
2. It locates the HTML file on your computer.
3. It reads the HTML document.
4. It processes the HTML and its referenced resources.
5. It displays the webpage.

---

## 2.6 How Does the Browser Locate Files Included in an HTML File?

An HTML document can include additional resources such as:

- CSS files.
- JavaScript files.
- Images.
- Videos.
- Fonts.

The browser locates these resources using the paths or URLs specified in the HTML document.

Let's consider the following project structure:

```text
MyWebsite/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
    └── logo.png
```

The HTML file can reference these resources as follows:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>My Website</title>

    <link rel="stylesheet" href="./css/style.css">
</head>
<body>

    <h1>Welcome to My Website</h1>

    <img src="./images/logo.png" alt="Website Logo">

    <script src="./js/script.js"></script>

</body>
</html>
```

### How Does It Work?

- `./css/style.css` tells the browser where to find the CSS file.
- `./images/logo.png` tells the browser where to find the image.
- `./js/script.js` tells the browser where to find the JavaScript file.

The browser follows these paths and loads the referenced resources.

If the resources exist at the specified locations and are accessible, the browser can load them without needing a backend server.

**Important:** Local file access is subject to browser security restrictions, especially when JavaScript tries to access other local files or make network requests.

---

## 2.7 How Does the Browser Process JavaScript Files?

We have discussed how browsers process HTML and CSS. Now let's understand how they execute JavaScript.

### HTML and CSS Processing

Browsers have built-in components that understand HTML and CSS.

- The HTML parser processes HTML documents and creates the DOM.
- The CSS parser processes CSS and helps determine how elements should look.

### JavaScript Processing

JavaScript is different because it contains programming instructions that must be executed.

For example:

```javascript
console.log("Hello, World!");
```

The browser needs a JavaScript engine to execute this code.

A **JavaScript engine** is software responsible for interpreting and executing JavaScript code.

Examples:

| Browser | JavaScript engine |
|---|---|
| Google Chrome | V8 |
| Microsoft Edge | V8 |
| Mozilla Firefox | SpiderMonkey |
| Safari | JavaScriptCore |

For example, Google Chrome uses the V8 JavaScript engine.

### What Does the JavaScript Engine Do?

The JavaScript engine:

1. Receives JavaScript code.
2. Parses and analyzes the code.
3. Compiles or interprets the code.
4. Executes the instructions.
5. Produces the expected results.

Modern JavaScript engines use a combination of interpretation and just-in-time (JIT) compilation to execute JavaScript efficiently.

### Example: HTML, CSS, and JavaScript Working Together

Consider this project:

**index.html**

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>My First Website</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1 id="heading">Hello World!</h1>

    <button id="myButton">Click Me</button>

    <script src="script.js"></script>

</body>
</html>
```

**style.css**

```css
body {
    font-family: Arial, sans-serif;
    text-align: center;
}

h1 {
    color: blue;
}
```

**script.js**

```javascript
const button = document.getElementById("myButton");
const heading = document.getElementById("heading");

button.addEventListener("click", function () {
    heading.textContent = "Welcome to JavaScript!";
});
```

### What Happens When the Browser Opens This Website?

1. The browser locates and reads `index.html`.
2. It processes the HTML and creates the webpage structure.
3. It finds `style.css` and applies the CSS styles.
4. It finds `script.js` and executes the JavaScript using its JavaScript engine.
5. JavaScript registers a click event listener on the button.
6. When the user clicks the button, JavaScript changes the heading text.

This demonstrates how HTML, CSS, and JavaScript work together to create an interactive website.

---

## 2.8 Summary: How Does a Local Static Webpage Work?

Let's summarize the entire process:

<escape>1.</escape> **HTML:** Defines the structure and content of a webpage.

<escape>2.</escape> **CSS:** Defines the appearance and styling of the webpage.

<escape>3.</escape> **JavaScript:** Adds behavior and interactivity.

<escape>4.</escape> **Browser:** Processes the HTML, CSS, and JavaScript and displays the webpage.

<escape>5.</escape> **JavaScript Engine:** Executes JavaScript instructions.

### The Overall Process

```text
        LOCAL COMPUTER
              |
              v
          index.html
              |
              v
       WEB BROWSER
              |
       +------+------+
       |      |      |
       v      v      v
      HTML   CSS    JavaScript
       |      |      |
       v      v      v
      DOM   Styles  JS Engine
       |      |      |
       +------+------+
              |
              v
       RENDERED WEBPAGE
              |
              v
       USER SEES THE PAGE
```

---

## 2.9 What Have We Learned Before Moving to Node.js?

So far, we have learned how a browser displays a webpage when the HTML, CSS, and JavaScript files are stored locally on our computer.

We can create a static webpage using HTML, CSS, and JavaScript without building a backend server.

However, there is an important question:

**What happens when our website needs to communicate with a remote computer (server)?**

For example:

- What happens when a user creates an account?
- Where is the user's information stored?
- How does a website retrieve information from a database?
- How does a user log in and access their account?
- How can multiple users access the same information?

A browser alone does not provide all the backend functionality needed to handle these operations.

This is where backend technologies become important.

In the next section, we will explore how websites work when their files and data are stored on remote computers called servers, and why Node.js is useful for building backend applications.

---

## Key Takeaways

- A webpage is a document structured using HTML.
- A web application allows users to perform tasks through a browser.
- A desktop application runs as software on a computer.
- A browser retrieves, processes, and displays web resources.
- Browser rendering converts webpage code into a visual representation.
- HTML defines structure, CSS defines appearance, and JavaScript adds behavior.
- A JavaScript engine executes JavaScript code.
- Local static webpages can work without a backend server.
- Backend technologies such as Node.js allow developers to build server-side applications that process requests, work with databases, and provide dynamic data.
## 2.2. How Does a Remote Static Web Page Work?

### Requesting and Receiving Data from a Remote Computer

A **remote static web page** is a web page stored on another computer called a **remote server**.

When you try to open that page, your browser sends a request to the remote server asking for the web page files. The server receives the request and sends the requested files back to your browser.

Once your browser receives the files, it processes them and displays (renders) the web page on your screen.

The basic process is:

1. The user enters a website address (URL) into the browser.
2. The browser locates the server containing the website.
3. The browser sends a request to the server.
4. The server sends the requested files back.
5. The browser processes the files and displays the web page.

---

### 1. Static vs. Dynamic Web Pages

At the end of the day, both static and dynamic web pages are displayed as HTML in the browser. However, they differ in how their HTML content is created and delivered.

#### A. Static Web Pages

The word **static** refers to something fixed that does not automatically change.

A static web page is an HTML document whose content has already been written and prepared before the user requests it.

A static website usually contains:

- **HTML:** Defines the structure and content of the page.
- **CSS:** Controls the appearance and styling of the page.
- **JavaScript (JS):** Adds interactivity and behavior.

When a web server receives a request for a static page, it sends the existing HTML file directly to the requesting browser.

**Important:** Static pages require someone to manually update the HTML or related files when the content needs to change.

Example:

Imagine a simple website displaying the following message:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome to My Website!</h1>
    <p>This is a static web page.</p>
</body>
</html>
```

Every visitor receives the same prepared HTML content unless the website owner updates the file.

#### B. Dynamic Web Pages

A **dynamic web page** displays content that can change depending on different conditions, such as:

- User input
- Time of day
- User's language
- User's location
- User account information
- Data stored in a database

Unlike a static page, a dynamic page can have its content generated or modified when a user requests it.

When the web server receives a request for a dynamic page, it may pass the request to an application server or backend application.

The backend application then:

1. Receives and processes the request.
2. Executes the server-side code and business logic.
3. Retrieves data from a database or another source if necessary.
4. Generates or prepares the response.
5. Sends the response back to the browser.

The browser then displays the received HTML or updates the page using data received from the backend.

**Example: Displaying a Website in Different Languages**

Imagine a website that supports English and French.

A backend developer can write logic that checks the user's language preference.

- If the user selects English, the backend provides the English content.
- If the user selects French, the backend provides the French content.

The same website can therefore display different content depending on the user's preferences.

**Static vs. Dynamic Comparison**

| Feature | Static Web Page | Dynamic Web Page |
|---|---|---|
| Content | Prepared in advance | Can be generated or changed |
| Server processing | Usually sends existing files directly | May execute backend logic |
| Database | Not required | Often used |
| Content changes | Usually requires manual updates | Can change based on data or conditions |
| Example | Simple portfolio page | Facebook, Gmail |

**Important:** A dynamic website does not necessarily need to generate an entirely new HTML document for every request. It can also send data, such as JSON, that JavaScript uses to update the existing page.

---

### 2. Requesting and Receiving Data from a Remote Computer

When a web page is stored on another computer (a remote server), your browser must ask that computer for the required files.

This process is called making an **HTTP request**.

The server receives the request and sends a response containing the requested resource or an error message.

The browser then processes the response and displays the web page when appropriate.

Whether a file is stored on your own computer (local) or on another computer (remote), the browser needs the correct location or address to find it.

### 3. Locating the Server Containing the Website

The browser needs to identify the server computer that stores the website files.

The two common ways to identify a server are:

- IP address
- Domain name

#### A. IP Address (Internet Protocol Address)

An **IP address** is a numerical address used to identify a device on an IP network.

A website's server can be reached using its IP address.

Example:

```text
63.245.215.20
```

IP addresses help computers communicate with one another over networks.

**Important clarification:** An IP address is not always the address of an internet router. A server can have its own public IP address, while devices connected to the same router may share one public IP address through a process called **Network Address Translation (NAT)**. Each device can also have a separate private IP address inside the local network.

Because numerical IP addresses are difficult for people to remember, domain names were introduced.

#### B. Domain Name

A **domain name** is a human-friendly name used to access a website.

Examples:

```text
google.com
youtube.com
evangadi.com
```

Instead of remembering a numerical IP address, users can enter an easy-to-remember domain name into their browsers.

A domain name is not technically the same thing as an IP address. It is a readable name that DNS can translate into the IP address needed to reach the server.

### 4. ICANN and DNS

Two important concepts related to domain names and IP addresses are ICANN and DNS.

#### A. ICANN (Internet Corporation for Assigned Names and Numbers)

ICANN is an organization responsible for coordinating important parts of the internet's unique identifier systems.

Its responsibilities include coordinating the domain name system and the allocation of IP address resources through the global internet numbering system.

It also coordinates the policies and processes used by domain name registries and registrars.

#### B. DNS (Domain Name System)

**DNS** is a system that translates human-readable domain names into IP addresses that computers use to communicate.

For example:

```text
Domain Name: google.com
IP Address: 142.250.190.14
```

The IP address above is only an example; the actual address returned for a domain can vary.

Think of DNS as the internet's phonebook:

- A person's name is like a domain name.
- A phone number is like an IP address.
- Looking up a person's phone number is like performing a DNS lookup.

When you enter a domain name into your browser, DNS helps the browser find the server associated with that domain.

**Learn more about DNS:**

[Cloudflare - What Is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/)

---

### 5. What Happens When a User Types a Web Address into a Browser?

Let's understand the complete process step by step.

Imagine that you want to visit:

```text
https://www.example.com
```

The following steps explain what happens behind the scenes.

#### Step 1: The User Enters a URL

The user types a website address into the browser's address bar.

Example:

```text
https://www.example.com
```

The browser identifies the domain name and determines how to access the requested resource.

#### Step 2: The Browser Looks Up DNS

The browser needs to find the IP address associated with the domain name.

It checks available DNS information, which may be cached locally or obtained through a DNS resolver.

The DNS system helps translate:

```text
www.example.com
```

Into an IP address.

#### Step 3: The Browser Connects to the Server

Once the browser has an IP address, it establishes a connection to the server.

For an HTTPS website, this normally involves establishing a secure connection using TLS.

#### Step 4: The Browser Sends an HTTP Request

After establishing the connection, the browser sends an HTTP request asking the server for the requested resource.

Example:

```http
GET / HTTP/1.1
Host: www.example.com
```

Here:

- `GET` is the HTTP method used to request a resource.
- `/` represents the root path of the website.
- `Host` identifies the domain being requested.

#### Step 5: The Server Sends an HTTP Response

The server receives and processes the request.

If the requested resource is available and the request is successful, the server may respond with:

```http
HTTP/1.1 200 OK
```

**200 OK** means that the request was successful.

The server then sends the requested content, such as an HTML document.

Other response status codes can indicate different results:

| Status Code | Meaning |
|---|---|
| 200 OK | Request succeeded |
| 301 Moved Permanently | Resource has a permanent new location |
| 404 Not Found | Requested resource was not found |
| 500 Internal Server Error | Server encountered an error |

#### Step 6: Data Is Transmitted Over the Network

The response data travels across the network.

Large responses may be transmitted in multiple smaller network packets. The underlying network protocols handle the transmission and reassembly of data.

#### Step 7: The Browser Renders the Web Page

Finally, the browser receives the response and processes the HTML, CSS, JavaScript, images, and other resources.

It then renders the web page and displays it to the user.

**Complete Request and Response Flow:**

```text
User
 |
 | 1. Enters URL
 v
Browser
 |
 | 2. DNS Lookup
 v
DNS Resolver
 |
 | 3. Returns IP Address
 v
Browser
 |
 | 4. Sends HTTP Request
 v
Remote Web Server
 |
 | 5. Sends HTTP Response
 v
Browser
 |
 | 6. Processes HTML, CSS, JS
 v
Web Page Displayed
```

---

### 6. How to Locate a Specific Website File on the Server

After locating the server that contains the website, the browser also needs to identify the specific file or resource being requested.

This location is represented by the **path** in the URL.

For example:

```text
https://www.example.com/courses.html
```

Here:

- `https` is the protocol.
- `www.example.com` is the domain name.
- `/courses.html` is the path to the requested resource.

#### A. What Happens When No Specific File Path Is Provided?

If a user enters only the domain name:

```text
https://www.example.com
```

The server typically looks for a default document, often named:

```text
index.html
```

For example, a website might have the following directory structure:

```text
public_html/
│
├── index.html
├── courses.html
├── about.html
├── contact.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── images/
    └── logo.png
```

When the user visits:

```text
https://www.example.com
```

The server may return:

```text
public_html/index.html
```

The exact default file and document root depend on the web server's configuration.

#### B. What Happens When a Specific File Path Is Provided?

Suppose a user enters:

```text
https://www.example.com/courses.html
```

The server looks for the requested `courses.html` resource under the website's configured document root.

In this example, it may correspond to:

```text
public_html/courses.html
```

The server then sends the requested file to the browser if it exists and the request is permitted.

**More Examples:**

| URL | Requested Resource |
|---|---|
| `https://www.example.com` | Default page, often `index.html` |
| `https://www.example.com/courses.html` | `courses.html` |
| `https://www.example.com/about.html` | `about.html` |
| `https://www.example.com/contact.html` | `contact.html` |

---

### 7. Summary

In this lesson, we learned how remote static web pages work and how browsers communicate with remote servers.

Key concepts:

- **Remote Server:** A computer that stores and provides website resources.
- **Static Web Page:** A page whose content is prepared in advance and usually delivered directly by the web server.
- **Dynamic Web Page:** A page whose content can be generated or changed based on user input, data, or server-side logic.
- **IP Address:** A numerical address used to identify a device on a network.
- **Domain Name:** A human-readable name used to access a website.
- **ICANN:** An organization that coordinates important internet naming and numbering systems.
- **DNS:** A system that translates domain names into IP addresses.
- **HTTP Request:** A message sent by the browser asking the server for a resource.
- **HTTP Response:** A message sent by the server back to the browser.
- **200 OK:** An HTTP status code indicating a successful request.
- **URL Path:** Identifies the specific resource requested from a website.

### 8. What We Learned About the Web

The basic communication process looks like this:

```text
User enters URL
       |
       v
Browser performs DNS lookup
       |
       v
Browser gets server IP address
       |
       v
Browser connects to remote server
       |
       v
Browser sends HTTP request
       |
       v
Server processes the request
       |
       v
Server sends HTTP response
       |
       v
Browser renders the web page
```

**Connection to the Next Lesson:**

Now that we understand how browsers request and receive files from remote servers, we can move on to learning about **Node.js**.

Node.js allows JavaScript to run outside the browser, making it possible to build backend applications that receive requests, execute server-side logic, communicate with databases, and send responses back to clients.