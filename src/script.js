/*
Guide Questions

1. Why does getElementById() return a single element while the other three methods return collections?

getElementById() returns only one element because every id should be unique within an HTML document. The other methods can match multiple elements that share the same class, tag name, or name attribute, so they return collections.

2. What data type does getElementsByClassName() return, and why can't you use array methods like .map() directly on it?

getElementsByClassName() returns an HTMLCollection. It is an array-like object but not a true JavaScript array, so methods such as .map() or .filter() cannot be used directly unless it is first converted into an array.

3. In what real-world scenario would getElementsByName() be more useful than getElementsByClassName()?

getElementsByName() is useful when working with HTML forms, such as selecting radio buttons, checkboxes, or text fields that share the same name attribute. This makes it easier to process user input without relying on CSS classes.
*/

const highlightColor = "#dce6f1";

document.getElementById("btnId").addEventListener("click", function () {
  const el = document.getElementById("msgId");
  el.style.backgroundColor = highlightColor;
});

document.getElementById("btnClass").addEventListener("click", function () {
  const els = document.getElementsByClassName("msgClass");

  for (let i = 0; i < els.length; i++) {
    els[i].style.backgroundColor = highlightColor;
  }
});

document.getElementById("btnTag").addEventListener("click", function () {
  const els = document.getElementsByTagName("p");

  for (let i = 0; i < els.length; i++) {
    els[i].style.backgroundColor = highlightColor;
  }
});

document.getElementById("btnName").addEventListener("click", function () {
  const els = document.getElementsByName("msgName");

  for (let i = 0; i < els.length; i++) {
    els[i].style.backgroundColor = highlightColor;
  }
});

document.getElementById("btnReset").addEventListener("click", function () {
  document.getElementById("msgId").style.backgroundColor = "";

  const classEls = document.getElementsByClassName("msgClass");
  for (let i = 0; i < classEls.length; i++) {
    classEls[i].style.backgroundColor = "";
  }

  const tagEls = document.getElementsByTagName("p");
  for (let i = 0; i < tagEls.length; i++) {
    tagEls[i].style.backgroundColor = "";
  }

  const nameEls = document.getElementsByName("msgName");
  for (let i = 0; i < nameEls.length; i++) {
    nameEls[i].style.backgroundColor = "";
  }
});
