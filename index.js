const inputBox = document.getElementById("input");
const result = document.querySelector(".result");
const errors = document.querySelector(".error");

updateResult();
let errorTime;

function updateResult () {
  if(inputBox.value < 0 || isNaN(inputBox.value)){
    errors.innerText = "Please enter the valid numbers";

    clearTimeout(errorTime);
    errorTime = setTimeout(() => {
      errors.innerText = "";
      inputBox.value ="";
    },1000)
  }else {
    result.innerText = (+inputBox.value/2.2). toFixed(2);

    setTimeout(() => {
      inputBox.value =  "";
      result.innerText= "";
    } ,10000)
  }
}


inputBox.addEventListener("input", updateResult)