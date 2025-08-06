// document.addEventListener("DOMContentLoaded", () => {
//   const inputText = document.querySelector(".input-text");
//   console.log(inputText.value,"HLHAFLH"); // logs current value
// });

let remainingValue = 150;
document.querySelector(".remaining-value").innerHTML = remainingValue;
document.addEventListener("input", () => {
  const inputText = document.querySelector(".input-text");

  if (inputText.value.length <= 150) {
    document.querySelector(".char-value").innerHTML = inputText.value.length;
    remainingValue -= 1;
    document.querySelector(".remaining-value").innerHTML = remainingValue;
  }
});

const clearIcon = document.querySelector(".clear-icon");

clearIcon.addEventListener("click", () => {
  const inputText = document.querySelector(".input-text");
  inputText.value = "";
});

let Words = 0;
let remainingWords=30

const inputText = document
  .querySelector(".input-text")
  .addEventListener("keydown", (e) => {
    if (e.key === " ") {
      Words += 1;
      document.querySelector(".totalWords-value").innerHTML=Words
     
      if(remainingWords<31){

         remainingWords-=1
            document.querySelector(".remaining-words").innerHTML=remainingWords
      } else{

        alert("Words Limit Reached")
      }


      console.log("key was pressed:", Words);
    }
  });
