const quoteText = document .querySelector(".quote"),
authorName = document .querySelector(".author .name"),
quoteBtn = document .querySelector("button");

function randomQuote(){
    fetch("https://api.quotable.io/random").then(res => res.json()).then(result => {
         console.log(result);
         quoteText.innerHTML = result.content;
          authorName.innerHTML = result.author;
    });
}
quoteBtn .addEventListener("click" ,randomQuote);