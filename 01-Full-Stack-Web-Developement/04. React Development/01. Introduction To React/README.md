# 1. Introduction to React

## 1.1. Introduction: Why Are We Learning ReactJS?

### Why We Learn ReactJS

- The main reason this course targets React is because a beginner-level programmer has a much higher percentage of success rate to penetrate the market if they know about React.
- React is not that hard to learn.
- There is a high demand for React developers now. It is a relatively new technology, and most people, including developers, do not know about it yet.
- **Note:** Everything we have learned so far was laying the groundwork to become a React developer. The combination of the above reasons gives you a better chance of being a competitor in the market if you become a decent React developer.

### Why Is React in Demand?

There are so many open-source platforms for making front-end web application development easier, like Angular. There are multiple reasons why everyone is shifting to the React.js library.

Below are some of the main reasons:

#### 1. Simplicity

React’s component-based approach, well-defined lifecycle, and use of just plain JavaScript make React very simple to learn, build a professional web (and mobile applications), and support.

React uses a special syntax called **JSX**, which allows you to mix HTML with JavaScript.

This is not a requirement; the developer can still write in plain JavaScript, but JSX is much easier to use.

#### 2. Performance

React allows developers to create large web applications that can alter data on the browser in a more performance-efficient way.

This better performance is due to React’s faster DOM manipulation.

We know that extensive DOM manipulation slows performance because the entire DOM object is updated for a simple change in part of the DOM.

React solved this using a virtual DOM and by updating only the part of the ReactDOM that has changed, not the entire DOM.

#### 3. Reusability of Code

React allows us to create reusable UI components.

Reusing components will save time for developers as they do not have to write various codes for the same features.

#### 4. Speed

Better speed in the development process because different developers can write individual parts on both client-side and the server-side.

#### 5. Integration with Other Libraries

React can be used with a combination of other JavaScript frameworks and libraries because it conveniently integrates with them.

#### 6. Simple to Learn

React is less complicated to learn (specifically when compared to Angular.js).

#### 7. Native Approach

React can be used to create mobile applications (using React Native).

React is now upgraded and can be used for developing mobile native applications for both Android and iOS platforms.

#### 8. Testability

ReactJS applications are super easy to test.

React views can be treated as functions of the state, so we can manipulate the state we pass to the ReactJS view and look at the output and triggered actions, events, functions, etc.

---

## 1.2. What Is ReactJS?

### What Is React.js?

**Definition 1:**

React.js is a JavaScript library that is used for building part of a website/app that the user interacts with, also known as a **user interface (UI)**.

This means that React is used for front-end development and runs in the browser.

We have already used another JavaScript library earlier in this course, the jQuery library.

**Definition 2:**

React is a JavaScript library that aims to increase the performance of applications and simplify the development of visual interfaces.

React.js is used for handling the view layer of the full MVC stack for web and mobile apps.

### Why Is React Called the View in the View Layer of MVC?

#### MVC (Model-View-Controller) Framework

MVC is an architectural/design pattern in software design that separates an application into three main logical components:

- Model
- View
- Controller

In its simplest form, it can be as simple as three folders, each dedicated to store the Model, View, and Controller components of an application in an organized manner.

#### 1. Model Component

This component stores all the data and the logic of our website/app.

#### 2. View Component

This component defines how the website/app should display the data to the user.

In short, this component generates part of the website that the user views or interacts with.

#### 3. Controller Component

This component, upon mouse/keyboard inputs from the user, orders the Model to update its data and then notifies the View component to display the updated data.

In short, this is a component that serves in the middle between the Model and Controller components by receiving and sending data from the View component to the Model component and vice versa.

### Why React Is Called the View in the MVC Layer

React is usually considered as the View layer of MVC because it is used to build and render part of a website that the user interacts with.

In short, React only focuses on the View component.

---

## 1.3. How Does ReactJS Work? What Makes React Faster?

### The `react` Library and the `react-dom` Package

There are two main React libraries we use to build the UI components of a web application:

#### A. The `react` Library

React is a JavaScript library that lets you develop a top user interface/UI for both web and mobile applications.

It also manages/tracks changes.

##### Why Import React from the `react` Library?

We import React because the JSX code we write in our React component must be converted into vanilla JavaScript.

Even if it is Babel that does the conversion of your JSX into vanilla JavaScript, Babel needs to use the `createElement` method available under the React (`React.createElement` method).

##### No Need to Import React from `react` for Simple Components

React has introduced a new JSX transform with the release of React 17, which automatically transforms JSX without using `React.createElement`.

This allows us to not import React. However, you will need to import React if, in your component, you use Hooks and other exports that React provides.

#### B. The `react-dom` Package

The `react-dom` is a package provided by the `react` library and is responsible to render UI in the browser.

`react-dom` provides DOM-specific methods that can be used at the top level of a web app to enable an efficient way of accessing and modifying the DOM.

**Note:** Most components do not need to use the `react-dom` package.

`react-dom` provides an API containing the various methods like:

- `render()`
- `findDOMNode()`
- `unmountComponentAtNode()`

The most important of all the ReactDOM’s methods is the `render()` method.

##### The `render()` Method from the `react-dom` Package

This function/method is used to render a single React Component or several Components wrapped together in a Component or a `div` element.

The `render()` function is the point of entry where the tree of React elements is created and updated.

---

### What Is ReactDOM (Virtual DOM)? What Makes React Efficient?

What makes React efficient is the fact that it uses the React Virtual DOM (ReactDOM) to handle changes on DOM.

Let us explain what we mean by that step by step.

#### A. Real DOM Manipulation Is Slower for Performance

To refresh your Phase 2 classes on DOM:

**Document Object Model (DOM)** is a tree-like representation of your website that gets loaded into the browser.

DOM represents the web page (the document containing HTML, CSS, JS) as an object model with properties and methods.

We use these properties/methods to select and change/manipulate the elements on the document.

##### Why Is Real DOM Manipulation Slow?

Every time there is a change in the document (change can be CSS whereby an element’s background color changes to “yellow”), the updated element and its children must be re-rendered.

This is a very resource-intensive process because the entire HTML and CSS need to be recreated and re-rendered, again.

It is this re-rendering of the entire document object (even for a slight change in the document) that makes real DOM’s manipulation slow.

React has a different way of handling changes on DOM, and this is where Virtual DOM comes in handy.

#### B. React’s Virtual DOM Manipulation for Better Performance

React starts by creating a replica of the real DOM, called **Virtual DOM (VDOM or ReactDOM)**.

##### VDOM (ReactDOM)

It is the virtual representation of the real DOM.

Every time there is a change in the DOM, it is the virtual DOM that gets updated, not the real DOM.

This replica is just a JavaScript object that contains the necessary description of what we want to be added on the DOM later.

---

### How Does React Keep Track of Changes in DOM?

#### Step 1: Creating a Virtual DOM

When new elements are added to/removed from the UI, React starts by creating a replica of the Real DOM, the virtual DOM.

We said that the virtual DOM is represented as a tree, and each element is a node on this tree.

If the state of any of these elements changes, a new virtual DOM tree is created.

**Note:** React always keeps the previous version of the virtual DOM before change.

#### Step 2: Comparing the Virtual DOM Versions (Diffing)

Then the current virtual DOM is compared/diffed to the previous virtual DOM.

**Diffing:** Comparing the difference between a previous version of the virtual DOM with the current version of the virtual DOM.

**Note:** React uses an efficient diff algorithm to compare the versions of the virtual DOM.

#### Step 3: Identifying the Differences

Then the virtual DOM identifies the difference between the 2 virtual DOM versions.

#### Step 4: Updating the Real DOM

Once it identifies the difference, the virtual DOM calculates the best possible method to make these changes to the real DOM.

It then goes back to the real DOM and only updates the part that is changed.

---

### Why Is DOM Manipulation Fast in Virtual DOM?

#### 1. Only the Object That Changed Will Be Updated in the Real DOM

When there is a change between the previous version of the virtual DOM and the current Version of the virtual DOM, React first updates the current virtual DOM.

It then goes to the real DOM and updates ONLY the specific object that has changed.

In short, there will be no re-rendering of the ENTIRE document when there is a change in the DOM, rather, only the change (which is the difference between the 2 versions of the VDOM) will be inserted into the real DOM.

#### 2. React Follows Batch Updates to Update the Real DOM

In React, updates to the real DOM are sent in batches instead of sending updates for every single change in state.

Re-rendering the entire DOM object is the most expensive part, and React efficiently ensures that the real DOM receives only batched updates to re-render the UI.