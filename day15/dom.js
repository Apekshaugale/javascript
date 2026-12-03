// dom:
// is document object model, which is a programming interface for web documents. It represents the page so that programs can change the document structure, style, and content. The DOM provides a structured representation of the document as a tree of objects, allowing developers to manipulate the elements and attributes of the HTML or XML documents dynamically.

//target the element with the id of "myElement"
// by iusing different id

// collection of different methods to target the element with the id of "myElement" in the DOM:

// 1. Using `getElementById` method:
// const myElement = document.getElementById("myElement");

// for each and for method we can used only one method to target the element with the id of "myElement" in the DOM.

// querySelector method:
// const myElement = document.querySelector("#myElement");
// IT WILLL RETURN THE FIRST ELEMENT THAT MATCHES THE SELECTOR.

// QUERY SELECTOR ALL method:
// const myElement = document.querySelectorAll("#myElement")[0];
// THIS WILL RETURN A NODE LIST OF ALL ELEMENTS THAT MATCH THE SELECTOR, AND WE CAN ACCESS THE FIRST ELEMENT USING INDEX [0].

// getElementsByTagName method:
// const myElement = document.getElementsByTagName("div")[0];

//! eventhandling and dom