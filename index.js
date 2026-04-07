//Detecting button press

var numberOfDrumButtons = document.querySelectorAll(".drum").length;

for(var i = 0; i < numberOfDrumButtons; i++)
{
    document.querySelectorAll(".drum")[i].addEventListener("click", function() {
        
   var buttonInnerHTML = this.innerHTML;
    makeSound(buttonInnerHTML);
    buttonAnimation(buttonInnerHTML);
           
    });
}

document.addEventListener("keypress", function(event) {
    
    makeSound(event.key);
    buttonAnimation(event.key);
});

//detecting keyboard press

function makeSound(key) {
   var capKey= key.toUpperCase();
     switch (capKey) {  


            case "W":
                var tom1 = new Audio("sounds/tom 2.mp3");
                tom1.play();
                break;
            case "A" : 

                var tom2 = new Audio("sounds/drum-tom.mp3");
                tom2.play();
                break;


            case "S":

                var tom3 = new Audio("sounds/floor-tom.mp3");
                tom3.play();
                break;


            case "D":

                var tom4 = new Audio("sounds/micro drum.mp3");
                tom4.play();
                break;
            case "J":

                var snare = new Audio("sounds/snare.mp3");
                snare.play();
                break;


            case "K":

                var crash = new Audio("sounds/crash.mp3");
                crash.play();
                break;


            case "L":

                var kick = new Audio("sounds/kick.mp3");
                kick.play();
                break;

            default:
    
    
        }
}

function buttonAnimation(currentKey) {

    var samllKey= currentKey.toLowerCase();
    var activeButton = document.querySelector("#" + samllKey);
    activeButton.classList.add("pressed");


    setTimeout(function() {
        activeButton.classList.remove("pressed");
    }, 100);
}