const texts={
    "The sun was shining brightly as the birds flew across the clear blue sky. It was a perfect day to go outside and enjoy the beauty of nature.",

    "Technology has changed the way we live and communicate. From smartphones to artificial intelligence, innovation continues to shape the future of humanity.",

    "Success does not come overnight. It requires patience, dedication, consistency, and the willingness to learn from your mistakes.",

    "The quick brown fox jumps over the lazy dog. A journey of a thousand miles begins with a single step.",

    "Learning a new programming language can be challenging at first, but regular practice and problem solving make the process much easier over time.",

    "The airplane climbed above the clouds as passengers watched the beautiful sunset through their windows. The city lights slowly disappeared in the distance.",

    "Every morning brings a new opportunity to improve yourself. Focus on your goals, stay disciplined, and never stop learning.",

    "The internet connects billions of people around the world, allowing them to exchange information, share ideas, and collaborate on exciting projects.",

    "A healthy lifestyle requires regular exercise, balanced nutrition, sufficient sleep, and proper hydration. Small daily habits can lead to significant long term improvements.",

    "Software developers spend their time writing code, debugging errors, designing applications, and finding efficient solutions to complex problems.",

    "The greatest discoveries often begin with simple questions. Curiosity encourages people to explore unfamiliar ideas and challenge existing beliefs.",

    "Artificial intelligence is transforming industries such as healthcare, education, transportation, and finance by automating tasks and improving decision making.",

    "On a cold winter morning, the streets were covered with snow. People walked carefully along the sidewalks while enjoying their warm cups of coffee.",

    "The universe contains billions of galaxies, each filled with stars, planets, and mysterious objects waiting to be discovered by future generations.",

    "Time is one of the most valuable resources in life. Once it is gone, it cannot be recovered, so use every moment wisely.",

};
let currentText='';
let currentIndex=0;
let startTime= null;
let timeLeft=60;
let timer=null;
let isActive=false;
let errors: 0;
let totalChars=0;
const textContent= document.getElementById('textContent');
const typingInput= document.getElementById('typingInput');
const startBtn= document.getElementById('startBtn');
const restBtn= document.getElementById('resetBtn');
const wpmElement= document.getElementById('wpmElement');
const accuracyElement= document.getElementById('accuracyElement');
const charactersElement= document.getElementById('charactersElement');
const progressFill= document.getElementById('progressFill');
const progressText= document.getElementById('progressText');
const timerElement= document.getElementById('timer');
const tryAgainBtn= document.getElementById('tryAgainBtn');

function loadNewText{
    currentText=texts[Math.floor(Math.random()*texts.length)];
    displayText();
}
function displayText(){
    textContent.innerHHTML=currentText.split('').map((char,index))=>
    `<span class="char pending" data-index="${index}">${char}</span>`
)
.join('');
}

function startTest(){
    isActive=true;
    startTime=Date.now();
    typingInput.disabled=false;
    typingInput.placeholder="Start typing...";
    typingInput.focus();
    startBtn.style.display='none';
    progressText.textCOntent='Test in progress';
    startTimer();
}
function startTimer(){
    timer=setInterval(()=>{
        timeleft--;
        timerElement.querySelector('span').textContent=timeleft;
        if(timeleft<=0) {
            endtest();
        }
        },1000);
}

function handleInput(e){
    if(!isActive) return;

    const inputValue=e.target.value;
    currentIndex=inputvalue.length;

    updateDisplay(inputValue);
    updateStats();
    updateProgress();
}
function updateDisplay(inputValue){
    const chars=document.querySelector('.char');
    errors=0;
    totalChars=currentIndex;

    chars.forEach(char, index)=>{
        char.className='char';

        if(index<inputValue[index]===currentIndex[index]){
            char.classList.add('correct')
        }else {
            char.classList.add('incorrect');
        }
        }else if(index===inputValue.length && index< currentText.length){
        char.classList.add('current');
    }else{
        char.classList.add('pending');
    }
    })
}

function updateStats




