let number = 0;
let numberText = document.getElementById("number");
let plusBtn = document.querySelector(".click-plus button");
let minusBtn = document.querySelector(".click-minus button");

numberText.innerText = number;

plusBtn.onclick = function () {
    if (number < 10) {
        number++;
        numberText.innerText = number;
    }
};

minusBtn.onclick = function () {
    if (number!=0) {
        number--;
        numberText.innerText = number;
    }
};
