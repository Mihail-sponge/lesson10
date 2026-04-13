let redbtn = document.querySelector (".red_btn");
let greenbtn = document.querySelector (".green_btn");
let bluebtn = document.querySelector (".blue_btn");
let whitebtn = document.querySelector (".white_btn");
let redblock = document.querySelector (".red")
let greenblock = document.querySelector (".green")
let blueblock = document.querySelector (".blue")

redbtn.addEventListener("click", function() {
    redblock.classList.remove("none")
    greenblock.classList.add("none")
    blueblock.classList.add("none")
})

greenbtn.addEventListener("click", function() {
    redblock.classList.add("none")
    greenblock.classList.remove("none")
    blueblock.classList.add("none")
})

bluebtn.addEventListener("click", function() {
    redblock.classList.add("none")
    greenblock.classList.add("none")
    blueblock.classList.remove("none")
})

whitebtn.addEventListener("click", function() {
    redblock.classList.remove("none")
    greenblock.classList.remove("none")
    blueblock.classList.remove("none")
})
