const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/guadan.jpg") {
    myImage.setAttribute("src", "images/aj.jpg");
  } else if(mySrc === "images/aj.jpg"){ 
    myImage.setAttribute("src", "images/guadan3k.jpg");
  }else if(mySrc === "images/guadan3k.jpg"){
    myImage.setAttribute("src", "images/1.jpg");
  }else if(mySrc === "images/1.jpg"){
    myImage.setAttribute("src", "images/2.jpg");
  }else if(mySrc === "images/2.jpg"){
    myImage.setAttribute("src", "images/3.jpg");
  }else if(mySrc === "images/3.jpg"){
    myImage.setAttribute("src", "images/guadan.jpg");
  }
};
//点击html时弹出666，且只弹出一次
// document.querySelector("html").addEventListener("click",()=>
//   alert("666"), { once: true });
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `你好, ${myName}，这是一些照片`;
  }
}
alert("点击图片可切换");
if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `你好,  ${storedName}，这是一些照片`;
}
myButton.onclick = () => {
  setUserName();
}
