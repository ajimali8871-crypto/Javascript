// =============================
// DOM BASICS CHEAT SHEET
// =============================



// Selectors
// var a = document.getElementById("main-heading")
// var a = document.getElementsByClassName("box")    //(HTML Collection Array .from())
var a = document.getElementsByTagName("p")        //(HTML Collection)
var a = document.getElementsByName("username")    //(NodeList)
var a = document.querySelector(".box")           //first match
var a = document.querySelectorAll(".box")        // all first match (Nodelist)


// Traversing
const child = document.getElementById("child");


var a = child.parentElement
var a = child.nextElementSibling
var a = child.previousElementSibling
var a = document.getElementById("list").children
// console.log(a);


// Loop through children
Array.from(document.getElementById("list").children)
.forEach((el, i) => {
    if(i == 1){
        el.style.color = "Red";
        el.style.fontweight = "bold";
    }else{
         el.style.color = "Green";
        el.style.fontweight = "bold";
    }
});



// Create & Add Elements
// const newItam = document.createElement("li");
// newItam.textContent = "Item 4";
// document.getElementById("list").appendChild(newItam);


// Modify Content
document.getElementById("main-heading").textContent = "Update Heading";
document.getElementById("list").innerHTML += "<li>Item 5</li>";


// Replace & Remove
const newItam = document.createElement("li");
newItam.textContent = "Item 4";
let list = document.getElementById("list");
let oldElement = list.children[1]
list.replaceChild(newItam, oldElement);
list.removeChild(list.children[0]);


// Clone Element
const copy = list.children[1].cloneNode(true);
list.appendChild(copy);

// Attributes
let le = document.querySelector("#main-heading");
let b = le.getAttribute("id");

// console.log(b);
