/*
Guide Questions

1. Why does getElementById() return a single element while the other three methods return collections?
- getElementById() returns only a single element because IDs in HTML are inherently unique. No two elements can possess them. Thus getElementById() defaults to catching only one element from the HTML document.

2. What data type does getElementsByClassName() return, and why can't you use array methods like .map() directly on it?
- getElementsByClassName() does not return a native array, instead it returns an HTMLCollection of type Element, as demonstrated by MDN’s reference below. That’s why array methods like .map() or .filter() doesn’t work on it unless it is first converted into an array.

3. In what real-world scenario would getElementsByName() be more useful than getElementsByClassName()?
- getElementsByName() would be more useful than getElementsByClassName() when it comes to selecting DOM Form objects, such as inputs, radio, email, etc. getElementsByClassName() is for more of a general use of selecting objects by their classes.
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
