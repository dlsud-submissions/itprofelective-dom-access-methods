/*
Guide Questions

1. Why does getElementById() return a single element while the other three methods return collections?

getElementById() returns only one element because an id must be unique in an HTML document. The other methods may match multiple elements, so they return collections.

2. What data type does getElementsByClassName() return, and why can't you use array methods like .map() directly on it?

It returns an HTMLCollection. It behaves like an array but is not a true JavaScript array, so array methods such as map() are unavailable unless it is converted first.

3. In what real-world scenario would getElementsByName() be more useful than getElementsByClassName()?

It is commonly used with forms, where multiple inputs share the same name attribute, such as radio buttons or checkboxes.
*/

document.getElementById("btnId").addEventListener("click", function () {
  const el = document.getElementById("msgId");

  el.style.backgroundColor = "#cfe2ff";
  el.style.color = "#0d47a1";
  el.style.fontWeight = "bold";
  el.textContent = "Accessed using getElementById()";
});

document.getElementById("btnClass").addEventListener("click", function () {
  const els = document.getElementsByClassName("msgClass");

  for (let i = 0; i < els.length; i++) {
    els[i].style.backgroundColor = "#f8d7da";
    els[i].style.color = "#c62828";
    els[i].style.fontWeight = "bold";
    els[i].textContent = "Accessed using getElementsByClassName()";
  }
});

document.getElementById("btnTag").addEventListener("click", function () {
  const els = document.getElementsByTagName("p");

  for (let i = 0; i < els.length; i++) {
    if (els[i].classList.contains("message-box")) {
      els[i].style.backgroundColor = "#eadcf7";
      els[i].style.color = "#6a1b9a";
      els[i].style.fontWeight = "bold";
      els[i].textContent = "Accessed using getElementsByTagName()";
    }
  }
});

document.getElementById("btnName").addEventListener("click", function () {
  const els = document.getElementsByName("msgName");

  for (let i = 0; i < els.length; i++) {
    els[i].style.backgroundColor = "#d4edda";
    els[i].style.color = "#1b8f3a";
    els[i].style.fontWeight = "bold";
    els[i].value = "Accessed using getElementsByName()";
  }
});

document.getElementById("btnReset").addEventListener("click", function () {
  // Reset all message boxes
  const boxes = document.getElementsByClassName("message-box");

  const originalTexts = [
    "Message via ID",
    "Message via Class",
    "Message via Tag",
  ];

  let textIndex = 0;

  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = "";
    boxes[i].style.color = "";
    boxes[i].style.fontWeight = "";

    if (boxes[i].tagName === "INPUT") {
      boxes[i].value = "Message via Name";
    } else {
      boxes[i].textContent = originalTexts[textIndex++];
    }
  }
});
