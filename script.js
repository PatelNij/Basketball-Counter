let x = 0
let y = 0

function add1() {
    x += 1
    document.getElementById("counter1").innerText=x
}

function add2() {
    x += 2
    document.getElementById("counter1").innerText=x
}

function add3() {
    x += 3
    document.getElementById("counter1").innerText=x
}

function aadd1() {
    y += 1
    document.getElementById("counter2").innerText=y
}

function aadd2() {
    y += 2
    console.log(y)
    document.getElementById("counter2").innerText=y
}

function aadd3() {
    y += 3
    document.getElementById("counter2").innerText=y
}