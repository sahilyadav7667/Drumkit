const sounds = {
    a: new Audio("sounds/tom-1.mp3"),
    s: new Audio("sounds/tom-2.mp3"),
    d: new Audio("sounds/tom-3.mp3"),
    f: new Audio("sounds/tom-4.mp3"),
    j: new Audio("sounds/crash.mp3"),
    k: new Audio("sounds/kick-bass.mp3"),
    l: new Audio("sounds/snare.mp3")
};

const drumButtons = document.querySelectorAll(".drum");
for (let i = 0; i < drumButtons.length; i++) {
    drumButtons[i].addEventListener('click', function () {
        const buttonInnerHTML = this.innerHTML;
        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
    });
}

document.addEventListener("keypress", function (event) {
    makeSound(event.key);
    buttonAnimation(event.key);
});

function makeSound(key) {
    if (sounds[key]) {
        sounds[key].currentTime = 0; // rewind to start
        sounds[key].play();
    }
}

function buttonAnimation(currentKey) {
    const btn = document.querySelector("." + currentKey);
    if (btn) {
        btn.classList.add("pressed");
        setTimeout(function () {
            btn.classList.remove("pressed");
        }, 100);
    }
}
