"use strict";

// Hamburgemenyn
const headerNavBtn = document.querySelector(".menu-toggle");
const headerNav = document.querySelector(".header-nav");

if (headerNavBtn && headerNav) {
    headerNavBtn.addEventListener("click", function () {
        headerNav.classList.toggle("open");
    });
}

// Boka returresa
const returnCheckbox = document.getElementById("returntrip");
const returnFields = document.getElementById("returnfields");

if (returnCheckbox && returnFields) {
    returnCheckbox.addEventListener("change", function () {
        returnFields.hidden = !returnCheckbox.checked;
    });
}

// Dina resebehov
const other = document.getElementById("other");
const extra = document.querySelector(".extra");

other.addEventListener("change", function () {
    extra.hidden = !other.checked;
});