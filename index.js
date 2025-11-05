let number = Math.floor(Math.random() * 101)
console.log(number)
const output = document.getElementById("outputMessage")
let win = false
let attempt = 1
const grade = document.getElementById("grade")

function game(){
    if(win === false){
        getGuess()
        input.value = ''
    }
    else{
        output.textContent = `Trafil si! Číslo bolo ${number}. Počet pokusov: ${attempt} Spusti hru znovu`
    }
}

function getGuess(){
    let input = document.getElementById("input").value
    if(!isNaN(input)){
        if(input < number && input != '' && input >= 0 && input <= 100){
            output.textContent = `Viac`
            attempt++
        }
        else if(input > number && input != '' && input >= 0 && input <= 100){
            output.textContent = `Menej`
            attempt++
        }
        else if(input = number && input !='' && input >= 0 && input <= 100){
            output.textContent = `Trafil si! Číslo bolo ${number}. Počet pokusov: ${attempt}`
            if(attempt > 20){
                grade.textContent = `F`
                grade.style.color = 'rgb(200,20,20)'
                grade.style.animation = 'none'
            }
            else if(attempt <= 20 && attempt >10){
                grade.textContent = `D`
                grade.style.color = 'rgb(200,150,0)'
                grade.style.animation = 'none'
            }
            else if(attempt <= 10 && attempt > 5){
                grade.textContent = `C`
                grade.style.color = 'rgb(250,200,0)'
                grade.style.animation = 'none'
            }
            else if(attempt <= 5 && attempt > 3){
                grade.textContent = `B`
                grade.style.color = 'rgb(50,200,100)'
                grade.style.animation = 'none'
            }
            else if(attempt <= 3 && attempt >1){
                grade.textContent = `A`
                grade.style.color = 'rgb(0,150,255)'
                grade.style.animation = 'none'
            }
            else{
                grade.textContent = `S`
            }
            win = true
        }
        else{
            output.textContent = `Prosím zadaj číslo od 0 do 100`
        }
    }
    else{
        output.textContent = `Prosím zadaj číslo od 0 do 100`
    }
}

function playAgain(){
    win = false
    output.textContent = `Ďalšie kolo!`
    grade.textContent = ``
    number = Math.floor(Math.random() * 101)
    console.log(number)
    attempt = 1
}