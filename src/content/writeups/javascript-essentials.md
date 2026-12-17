---
title: "JavaScript Essentials"
summary: "JavaScript basics from a security angle: variables, data types, functions, loops and conditionals, how JS is included in HTML, and how obfuscation and minification hide logic."
date: 2026-11-14T21:20:19.902Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Programming & Data"
os: "Web"
tags: ["JavaScript", "Web Security", "HTML", "Obfuscation"]
status: "solved"
draft: false
chain: []
---

### Introduction
JavaScript (JS) is a popular scripting language that allows web developers to add interactive features to websites containing HTML and CSS (styling). Once the HTML elements are created, you can add interactiveness like validation, onClick actions, animations, etc, through JS. Learning the language is equally important as that of HTML and CSS. The JS scripts are used primarily with HTML.

### Essential Concepts
#### Variables

Variables are containers that allow you to store data values in them. Like any other language, variables in JS are similar to containers to store data. When you store something in a bucket, you also need to label it so that it can be referenced later on easily. Similarly, in JS, each variable has a name; when we store a certain value in a variable, we assign a name to it to reference it later. 
There are three ways to declare variables in JS: `var`, `let`, and `const`. While `var` is function-scoped, both `let`, and `const` are block-scoped, offering better control over variable visibility within specific code blocks.

#### Data Types

In JS, data types define the type of value a variable can hold. Examples include `string` (text), `number`, `boolean` (true/false), null, undefined, and object (for more complex data like arrays or objects).

#### Functions

A function represents a block of code designed to perform a specific task. Inside a function, you group code that needs to perform a similar task. For example, you are developing a web application in which you need to print students' results on the web page. The ideal case would be to create a function `PrintResult(rollNum)` that would accept the roll number of the user as an argument.

<figure class="md-figure"><img src="./media/pasted-image-20261114215843.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

So, instead of writing the same print code for all the students, we will use a simple function to print the result.

#### Loops

Loops allow you to run a code block multiple times as long as a condition is `true`. Common loops in JS are `for`, `while,` and `do...while`, which are used to repeat tasks, like going through a list of items. For example, if we want to print the results of 100 students, we can call the PrintResult(rollNum) function 100 times by writing it 100 times, or we can create a loop that will be iterated through 1 to 100 and will call the PrintResult(rollNum) function as shown below.

<figure class="md-figure"><img src="./media/pasted-image-20261114215902.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

### JS Overview

In this task, we’ll use JS to create our first program. JS is an **interpreted** language, meaning the code is executed directly in the browser without prior compilation. Below is a sample JS code demonstrating key concepts, such as **defining a variable**, **understanding data types**, **using control flow statements**, and writing simple functions. These essential building blocks help create more dynamic and interactive web apps. Don’t worry if it looks a bit new now - we will discuss each of these concepts in detail later on.

<figure class="md-figure"><img src="./media/pasted-image-20261114215824.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

JS is primarily executed on the client side, which makes it easy to inspect and interact with HTML directly within the browser. We’ll use the `Google Chrome Console` feature to run our first JS program, allowing us to write and execute JS code easily without additional tools. Follow these steps to get started:

Once Chrome is open, press `Ctrl + Shift + I` to open the `Console` or right-click anywhere on the page and select `Inspect`.

<figure class="md-figure"><img src="./media/pasted-image-20261114221826.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

- Then, click on the `Console` tab. This console allows you to run JS code directly in the browser without installing additional software.

Let's create a simple JS program that adds two numbers and displays the result. Below is the code:

<figure class="md-figure"><img src="./media/pasted-image-20261114221858.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261114221737.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
What is the code output if the value of x is changed to 10?
-> `The result is: 20`
Is JavaScript a compiled or interpreted language?
-> `Interpreted`

### Integrating JS in HTML

#### Internal JavaScript

Internal JS refers to embedding the JS code directly within an HTML document. This method is preferable for beginners because it allows them to see how the script interacts with the HTML. The script is inserted between `<script>` tags. These tags can be placed inside the `<head>` section, typically used for scripts that need to be loaded before the page content is rendered, or inside the `<body>` section, where the script can be utilised to interact with elements as they are loaded on the web page.

**Example**

<figure class="md-figure"><img src="./media/pasted-image-20261114222409.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261114222449.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

In this HTML document, we are using internal JS, meaning the code is placed directly inside the HTML file within the `<script>` tag. The script performs a simple task: it adds two numbers (x and y) and then displays the result on the web page. The JS interacts with the HTML by selecting an element `(**<p> with id="result")` and updating its content using `document.getElementById("result").innerHTML`. This internal JS is executed when the browser loads the HTML file.

  

#### External JavaScript

External JS involves creating and storing JS code in a separate file ending with a `.js` file extension. This method helps developers keep the HTML document clean and organised. The external JS file can be stored or hosted on the same web server as the HTML document or stored on an external web server such as the cloud.

We will use the same example for external JS but separate the JS code into a different file.

First, create a new file named `script.js` and save it on the `Desktop` with the following code:

<figure class="md-figure"><img src="./media/pasted-image-20261114222722.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

Next, create a new file named `external.html` and paste the following code (notice that the HTML code is the same as that of the previous example):

<figure class="md-figure"><img src="./media/pasted-image-20261114222801.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

#### Verifying Internal or External JS

When pen-testing a web application, it is important to check whether the website uses internal or external JS. This can be easily verified by viewing the page's source code. To do this, open the page `external_test.html` located in the `exercise` folder in `Chrome`, right-click anywhere on the page, and select `View Page Source`.

<figure class="md-figure"><img src="./media/pasted-image-20261114223211.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
Which type of JavaScript integration places the code directly within the HTML document?
`Internal`
Which method is better for reusing JS across multiple web pages?
`External`
What is the name of the external JS file that is being called by **external_test.html**?
`thm_external.js`
What attribute links an external JS file in the `<script>` tag?
`src`

### Abusing Dialogue Functions

One of the main objectives of JS is to provide dialogue boxes for interaction with users and dynamically update content on web pages. JS provides built-in functions like `alert`, `prompt`, and `confirm` to facilitate this interaction. These functions allow developers to display messages, gather input, and obtain user confirmation. However, if not implemented securely, attackers may exploit these features to execute attacks like Cross-Site Scripting (XSS), which you will cover later in this module.

We will be using the `Google Chrome console` in the upcoming exercises.

#### Alert

The alert function displays a message in a dialogue box with an "`OK`" button, typically used to convey information or warnings to users. For example, if we want to display "`Hello THM`" to the user, we would use an `alert("HelloTHM");`. To try it out, open the Chrome console, type `alert("Hello THM")`, and press Enter. A dialogue box with the message will appear on the screen.

<figure class="md-figure"><img src="./media/pasted-image-20261114223746.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

#### Prompt

The prompt function displays a dialogue box that asks the user for input. It returns the entered value when the user clicks "`OK`", or null if the user clicks "`Cancel`". For example, to ask the user for their name, we would use `prompt("What is your name?");`.
To test this, open the Chrome console and paste the following that asks for a username and then greets him.

<figure class="md-figure"><img src="./media/pasted-image-20261114223922.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

Once you paste the code and hit Enter, a dialogue box will appear, and the value entered by the user will be returned to the console.

<figure class="md-figure"><img src="./media/pasted-image-20261114224522.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261114224539.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

#### Confirm

The confirm function displays a dialogue box with a message and two buttons: "`OK`" and "`Cancel`". It returns true if the user clicks "`OK`" and false if the user clicks "`Cancel`". For example, to ask the user for confirmation, we would use `confirm("Are you sure?");`. To try this out, open the Chrome console, type `confirm("Do you want to proceed?")`, and press `Enter`.

<figure class="md-figure"><img src="./media/pasted-image-20261114224826.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
In the file **invoice.html**, how many times does the code show the alert Hacked?

<figure class="md-figure"><img src="./media/pasted-image-20261114225100.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

-> `5`

Which of the JS interactive elements should be used to display a dialogue box that asks the user for input?
-> `prompt`

If the user enters Tesla, what value is stored in the carName= prompt("What is your car name?")? in the carName variable?
-> `Tesla`

### Bypassing Control Flow Statements

Control flow in JS refers to the order in which statements and code blocks are executed based on certain conditions. JS provides several control flow structures such as `if-else`, `switch` statements to make decisions, and loops like `for`, `while`, and `do...while` to repeat actions. Proper use of control flow ensures that a program can handle various conditions effectively.

#### Conditional Statements in Action

One of the most used conditional statements is the `if-else` statements, which allows you to execute different blocks of code depending on whether a condition evaluates to `true` or `false`.

To test this practically, let's create a file `age.html` on the Desktop of the attached VM and paste the following code:

<figure class="md-figure"><img src="./media/pasted-image-20261114225343.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

Double-click the file to open it in Google Chrome. You will see the following image:

<figure class="md-figure"><img src="./media/pasted-image-20261114225637.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

#### Bypassing Login Forms

Suppose a developer has implemented authentication functionality in JS, where only users with the username "`admin`" and passwords matching a specific value are allowed to log in. To see this in action, open the `login.html` file in the exercises folder.
When you double-click the file and open it in your browser, it will prompt you for a username and password. If the correct credentials are entered, it will display a message confirming that you are logged in, as shown below:

<figure class="md-figure"><img src="./media/pasted-image-20261114225915.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*

What is the message displayed if you enter the age less than 18?

<figure class="md-figure"><img src="./media/pasted-image-20261114230015.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

-> `You are a minor.`

What is the password for the user admin?

<figure class="md-figure"><img src="./media/pasted-image-20261114230137.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

-> `ComplexPassword`

### Exploring Minified FIles

Minification in JS is the process of compressing JS files by removing all unnecessary characters, such as spaces, line breaks, comments, and even shortening variable names. This helps reduce the file size and improves the loading time of web pages, especially in production environments. Minified files make the code more compact and harder to read for humans, but they still function exactly the same.

Similarly, **obfuscation** is often used to make JS harder to understand by adding undesired code, renaming variables and functions to meaningless names, and even inserting dummy code.

#### Practical  Example
Create a file on the Desktop of the attached VM with the name `hello.html` and paste the following HTML code:

<figure class="md-figure"><img src="./media/pasted-image-20261114230438.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

Then, create another file with the name `hello.js` and add the following code:

<figure class="md-figure"><img src="./media/pasted-image-20261114230451.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

Now, double-click the `hello.html` file to open it in Google Chrome. Once the file is opened, you will see an alert greeting you with "`Welcome to THM`".

<figure class="md-figure"><img src="./media/pasted-image-20261114230534.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

#### Obfuscation in Action

Now, we will try to minify and obfuscate the JS code using an online tool. Visit the [website](https://codebeautify.org/javascript-obfuscator) and copy the contents of `hello.js`, and paste them into the dialogue box on the website. The tool will minify and obfuscate the code, turning it into a string of gibberish characters shown below:

<figure class="md-figure"><img src="./media/pasted-image-20261114230724.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

But what if we tell you that these gibberish characters are still fully functional code? The only difference is that they are not human-readable, but the browser can still execute them correctly.

#### Deobfuscating a Code

We can also deobfuscate an obfuscated code using an online tool. Visit the [website](https://obf-io.deobfuscate.io/), then paste the obfuscated code into the provided dialogue box. The website will generate the equivalent, human-readable JS code for you, making it easier to understand and analyze the original script.

<figure class="md-figure"><img src="./media/pasted-image-20261114230929.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
What is the alert message shown after running the file **hello.html**?
->`Welcome to THM`

<figure class="md-figure"><img src="./media/pasted-image-20261114231114.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261114231258.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

What is the value of the **age** variable in the following obfuscated code snippet?
age=0x1*0x247e+0x35*-0x2e+-0x1ae3;

<figure class="md-figure"><img src="./media/pasted-image-20261114231417.png" alt="JavaScript Essentials — screenshot" loading="lazy" decoding="async" /></figure>

-> `21`

Is it a good practice to blindly include JS in your code from any source (yea/nay)?
`nay`
