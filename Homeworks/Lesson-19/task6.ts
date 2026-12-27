function moveAthlete(athlete: HTMLLIElement) {
    let selectedList = document.getElementById("selectedAthletes") as HTMLUListElement
    let availableList = document.getElementById("availableAthletes") as HTMLUListElement
    
    
    if (athlete.parentElement?.id === "availableAthletes") {
        selectedList.appendChild(athlete)
    }  else {
        availableList.appendChild(athlete)
    }
    

}