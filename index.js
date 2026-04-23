let misol = document.getElementById("misol")
let javob ;

function misolYozish(){
    let a = Math.floor(Math.random() * 100)
    let b = Math.floor(Math.random() * 100)

    misol.innerText = `${a} + ${b} = `

    let c = Math.floor(Math.random() * 2 + 1)
    

    if (c === 1) {
        misol.innerText += a + b;
        javob = true 
    } else {
        let d = Math.floor(Math.random() * 150 + 30)
        misol.innerText += d
        javob = false;
    }
}

misolYozish()


let ball = document.getElementById("ball")
let n = 0 

function tekshirish(variant){
    if(variant === javob) {
        n++
    }else{
        n--
    }
    ball.innerText = `ball: ${n}`
    misolYozish()
}
