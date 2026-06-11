// youtube 
const $text = document.querySelector(".search p");
const letters = ["회생인사이드"];
const speed = 150;
let i = 0;
function typing() {
    const currentLetter = letters[i];
    function type() {
        if ($text.textContent.length < currentLetter.length) {
            $text.textContent += currentLetter[$text.textContent.length];
            setTimeout(type, speed);
        } else {
            setTimeout(erase, 2000);
        }
    }
    function erase() {
        if ($text.textContent.length > 0) {
            $text.textContent = currentLetter.substring(0, $text.textContent.length - 1);
            setTimeout(erase, speed / 2);
        } else {
            setTimeout(type, 1000);
        }
    }
    type();
}
document.addEventListener("DOMContentLoaded", typing);