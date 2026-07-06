 let numbtn=document.querySelectorAll(".num");
 console.log(numbtn);
 let displayValue="";
 function updateScreen() {
    document.getElementById("display").value = displayValue;
}

numbtn.forEach((button) => {
    button.addEventListener("click", () => {
          displayValue += button.textContent;
        updateScreen();
    });
});
let opbtn = document.querySelectorAll(".op");
opbtn.forEach((button) => {
    button.addEventListener("click", () => {
        displayValue += button.textContent;
        updateScreen();
    });
});
let clrbtn = document.getElementById("clear");
clrbtn.addEventListener("click", () => {
    displayValue = "";
    updateScreen();
});
let eqbtn = document.getElementById("equal");
eqbtn.addEventListener("click", () => {
    let result = eval(displayValue);
        displayValue = result.toString();
         updateScreen();
}
);

