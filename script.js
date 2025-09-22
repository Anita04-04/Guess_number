'use strict';

let number = Math.trunc(Math.random()*20) + 1;
console.log(number);
let score = 20;
let highscore = 0;

let message = function(msg){
     document.querySelector('.message').textContent = msg;
}

document.querySelector('.check').addEventListener('click',function(){

   const guess = document.querySelector('.guess').value;
     console.log(guess, typeof guess);
    if(!guess){
       // document.querySelector('.message').textContent = 'No number!';
       message('No Number!');
    }else if(guess == number){
       // document.querySelector('.message').textContent = '✅ correct number!';
       message('✅ correct number!')
        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.number').style.width = '30rem';
        document.querySelector('.number').textContent = number;
        if(score > highscore){
            highscore = score;
            document.querySelector('.highscore').textContent = highscore;
        }
    }else if(guess !== number){
     if(score > 1 ){
        document.querySelector('.message').textContent = guess > number ? '📈 To High' : '📉 To Low';
    
        score--;
       // document.querySelector('.message').textContent = '📈 To High';
        document.querySelector('.score').textContent = score;
        } else{
        //document.querySelector('.message').textContent = '⛔ You Lost the game';
        message('⛔ You Lost the game');
        document.querySelector('.score').textContent = 0;
    } 
         
    }
    // else if(guess > number){
    //     if(score > 1 ){
    //     score--;
    //     document.querySelector('.message').textContent = '📈 To High';
    //     document.querySelector('.score').textContent = score;
    //     } else{
    //     document.querySelector('.message').textContent = '⛔ You Lost the game';
    //     document.querySelector('.score').textContent = 0;
    // }  
    // }
    
    // else if(guess < number){
    //     if(score > 1){
    //     score--;
    //     document.querySelector('.message').textContent = '📉 To Low';
    //     document.querySelector('.score').textContent = score;
    //     }else{
    //     document.querySelector('.message').textContent = '⛔ You Lost the game';
    //     document.querySelector('.score').textContent = 0;
    // }
    // }

});

document.querySelector('.again').addEventListener('click', function() {
 number = Math.trunc(Math.random()*20) + 1;
console.log(number);
score = 20;
document.querySelector('.message').textContent = 'Start guessing...';
document.querySelector('.score').textContent = score;
document.querySelector('.number').textContent = '?';
document.querySelector('.guess').value = '';
document.querySelector('body').style.backgroundColor = '#222';
document.querySelector('.number').style.width = '15rem';

})
