// Practice 1
function changeColor() {
  const paragraph = document.getElementById("change");
  let colors = document.getElementById("select_color").value;
  paragraph.style.color = colors;
}
function changeBgColor() {
  const paragraph = document.getElementById("change");
  let colors = document.getElementById("select_bgcolor").value;
  paragraph.style.backgroundColor = colors;
}

// Practice 2
let textCount = document.getElementById("text_count");
let displayTextCount = document.getElementById("displayLength");

textCount.onkeyup = function () {
  let text = textCount.value.length;
  displayTextCount.innerHTML = `The total character is ${text}`;
  if (text >= 200) {
    displayTextCount.style.color = "red";
  } else {
    displayTextCount.style.color = "black";
  }
};


// Practice 3
document.getElementById("mainForm").addEventListener("submit", (event)=> {
    event.preventDefault();
  let name = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let message = document.getElementById("message")
  if (name === "" || password === "") {
    message.textContent = "Please fill both fields"
    message.style.color = "red"
  }else{
    message.textContent = `Welcome ${name}`
     message.style.color = "green"
   
  }


})







