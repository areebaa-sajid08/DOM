// var container = document.getElementsByClassName("container")[0];
// console.log(container);
// var box2 = container.childNodes[3]
// console.log(box2);
// var body = box2.parentNode.parentNode;
// console.log(body);
// var p = document.getElementsByTagName("p");
// console.log(p);
// var paragraph = document.getElementsByClassName("paragraphs")[0];
// var ppp = paragraph.childNodes[7];
// var parent = ppp.parentNode;
// console.log(parent);

var nodetype = document.getElementById("form-content")
console.log(nodetype.nodeType);

var lastName = document.getElementById("lastName");
console.log(lastName.nodeType);
console.log(lastName.childNodes[0].nodeType);
console.log(lastName.childNodes[0].nodeValue = "SMIT");

var content = document.getElementById("main-content");
console.log(content.firstChild);
console.log(content.lastChild);


console.log(lastName.nextElementSibling);
console.log(lastName.previousSibling);

var email = document.getElementById("email");
console.log(email.parentNode);
console.log(email.nodeType);
