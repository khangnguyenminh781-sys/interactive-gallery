function upDate(previewPic) {
  console.log("hover or focus");
  document.getElementById("display").innerHTML = previewPic.alt;
}

function unDo() {
  document.getElementById("display").innerHTML =
    "Hover or focus on an image";
}

function addFocusEvents() {
  let images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].addEventListener("focus", function () {
      upDate(this);
    });

    images[i].addEventListener("blur", unDo);
  }
}

function addTabIndex() {
  let images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex added to image " + i);
  }
}

window.onload = function () {
  console.log("Page loaded");

  addFocusEvents();
  addTabIndex();
};