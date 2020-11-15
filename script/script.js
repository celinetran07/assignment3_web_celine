"use strict";
document.addEventListener("DOMContentLoaded", setup);
//placed these as global variables to prevent declaration repetitions 
let text = document.querySelector('#quote');
let textError = document.querySelector('#errorOccur');

let imgArr = new Array();
imgArr[0] = "img/angry.jpg"
imgArr[1] = "img/disgusted.jpg"
imgArr[2] = "img/sad.jpg"
imgArr[3] = "img/thinking.jpg"
imgArr[4] = "img/touchingStach.jpg"
imgArr[5] = "img/frowning.jpg"
imgArr[6] = "img/combing.jpg"

let index = 0

function setup() {
    const btn = document.querySelector("button");
    btn.addEventListener("click", (e) => {
        changeImg();
        getQuote(e);
    });
}

function changeImg() {
    const main = document.querySelector('#main');
    if (index > imgArr.length - 1) {
        index = 0;
    }
    let url = 'url(' + imgArr[index] + ')';
    main.style.backgroundImage = url;
    index = index + 1;

}

function getQuote(e) {
    let promise = 'https://ron-swanson-quotes.herokuapp.com/v2/quotes';
    fetch(promise)
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error(`Server could not respond. Status code: ${response.status}`);
            }
        })
        .then(quote => displayQuote(quote))
        .catch(error => dealWithNetError(error));
}

function displayQuote(quote) {
    if (textError.textContent != '') {
        textError.textContent = '';
    }
    text.textContent = quote;
}

function dealWithNetError(error) {
    text.textContent = '';
    textError.textContent = error + ' Try Again.';
}