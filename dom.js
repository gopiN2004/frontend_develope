
function change(){ 
    document.getElementById("a").
    innerHTML="Introduction to DOM"
}
document.getElementsByClassName("b")[0].innerHTML="Introduction to DOM selectors"
document.getElementsByTagName("h1")[2].
innerHTML="Introductio to DOM events"
function bg(){
    let r=Math.floor(Math.random()*255)
    let g=Math.floor(Math.random()*255)
    let b=Math.floor(Math.random()*255)
    let color="rgb("+r+","+g+","+b+")"
    document.querySelector("#a1").style.color=color
}
