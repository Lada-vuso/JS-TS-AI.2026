"use strict";
function moveAthlete(athlete) {
    var _a;
    let selectedList = document.getElementById("selectedAthletes");
    let availableList = document.getElementById("availableAthletes");
    if (((_a = athlete.parentElement) === null || _a === void 0 ? void 0 : _a.id) === "availableAthletes") {
        selectedList.appendChild(athlete);
    }
    else {
        availableList.appendChild(athlete);
    }
}
