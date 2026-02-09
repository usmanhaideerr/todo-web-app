let btn = document.querySelector(".btn");
let inp = document.querySelector("input");
let ul = document.querySelector("#items");
let lis = document.querySelectorAll("li");

btn.addEventListener("click", () => {
  let newLi = document.createElement("li");
  newLi.innerText = inp.value;
  if (newLi.innerText === "") {
    window.alert("please enter todo")
    newLi.remove();
  } else {
    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("deletebtn");
    ul.appendChild(newLi);
    newLi.appendChild(delbtn);
    inp.value = "";
  }
});

ul.addEventListener("click", (event) => {
  if (event.target.nodeName == "BUTTON") {
    let listItem = event.target.parentElement;
    listItem.remove();
  }
});
