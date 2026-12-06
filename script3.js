let randomnum =  parseInt(Math.random()*100 +1 )


const submit = document.querySelector('#subt')
const userinput = document.querySelector('#guessField')
const guessslot = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')
const startover = document.querySelector('.resultParas')
const p = document.createElement('p')

let prevguess = [];
let numguess = 1;
let playgame = true

if (playgame) {
  submit.addEventListener('click' , function(e){
 e.preventDefault()
 const guessgame =  parseInt(userinput.value)
 validateGuess(guessgame)
  })    
}

function validateGuess(guess){
   if(isNaN(guess)){
     alert("please inter a valid num ")
   } else if (guess < 1 ){
 alert("please inter the higher than 1  ")
   } else if (guess > 100){
    alert('inter a num is less than 100')
   } else{
      prevguess.push(guess) 
      if (numguess === 10) {
       displayGuess(guess)
       displayMessage(`game over.random num was ${randomnum}`) 
       endGame()
      } else{
        displayGuess(guess)
        checkGuess(guess)
      }
   }
}
function checkGuess(guess){
   if(guess === randomnum){
    displayMessage(`you guesses right `)
    endGame()
   } else if (guess < randomnum){
     displayMessage(  `num is toooo low`)
   } else if (guess > randomnum){
displayMessage(`num is tooo high `)
   }
}
function displayGuess(guess){
  userinput.value = "";
  guessslot.innerHTML += `${guess} ,  `;
  numguess++;
  remaining.innerHTML =`${11-numguess}`
}
function displayMessage(message){
   lowOrHi.innerHTML = `<h2>${message}</h2>`
}
function endGame(){
   userinput.value = "" ;
   userinput.setAttribute('disabled' ,"")
   p.classList.add('button')
   p.innerHTML = `<h2 id = "newGame" style="cursor:pointer">startnew game</h2>`
   startover.appendChild(p)
   playgame = false
   newGame()
}
function newGame(){
   const newGamebutton = document.querySelector('#newGame')
   newGamebutton.addEventListener('click' , function(e){
  randomnum =  parseInt(Math.random()*100 +1 );
  prevguess =[]
  numguess =1 
  guessslot.innerHTML = ""
  remaining.innerHTML = `${11-numguess}`
  userinput.removeAttribute('disabled')
  startover.removeChild(p)
  lowOrHi.innerHTML = ""
  playgame = true
   })
}
