var PI = 3.14;

var hideResultTimeoutId = null;

function calculate() {

  var radiusInput = document.getElementById("radiInput");
  var unitSelect = document.getElementById("unitSelect");
  var resultBox = document.getElementById("result-box");


  var radiusText = radiusInput.value; // input is text
  var radius = parseFloat(radiusText); // convert text to number

 
  if (hideResultTimeoutId !== null) {
    clearTimeout(hideResultTimeoutId);
    hideResultTimeoutId = null;
  }

  if (isNaN(radius) || radius <= 0) {
    resultBox.innerHTML = "Please enter a valid radius greater than 0.";
    resultBox.classList.add("show");

    hideResultTimeoutId = setTimeout(function () {
      resultBox.classList.remove("show");
      resultBox.innerHTML = "";
    }, 10000);

    return;
  }

  var unit = unitSelect.value;
  if (unit !== "cm" && unit !== "m") {
    resultBox.innerHTML = "Please select a unit (cm or m).";
    resultBox.classList.add("show");

    hideResultTimeoutId = setTimeout(function () {
      resultBox.classList.remove("show");
      resultBox.innerHTML = "";
    }, 10000);

    return;
  }

  var circumference = 2 * PI * radius;
  var area = PI * radius * radius;

  var areaUnit = unit + "²";

  resultBox.innerHTML =
    "The Circumference is: " + circumference + " " + unit + "<br>" +
    "The Area is: " + area + " " + areaUnit;

  resultBox.classList.add("show");

  hideResultTimeoutId = setTimeout(function () {
    resultBox.classList.remove("show");
    resultBox.innerHTML = "";
  }, 10000);
}

document.addEventListener("DOMContentLoaded", function () {
  var radiusInput = document.getElementById("radiInput");
  var unitSelect = document.getElementById("unitSelect");

  radiusInput.addEventListener("keydown", function (e) {
    // Block plus and minus
    if (e.key === "+" || e.key === "-") {
      e.preventDefault();
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      calculate();
    }
  });

  unitSelect.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      calculate();
    }
  });
});
