const quote = document.getElementById("quote");
const author = document.getElementById("name")
const button = document.getElementById("btn");

async function getQuote(){ /* a function that will work with something that takes time */
    quote.classList.add("fade");
    author.classList.add("fade");

    try{
        const response = await fetch("https://dummyjson.com/quotes/random");
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json(); /* The API sends data in JSON format */

        setTimeout(() => {/*wait 0.5 seconds before running the code, so that the fade animation finishes first */
        quote.innerText = data.quote;/* this places the quote inside <p id="quote"></p> */
        author.innerText = " - " + data.author;/* This displays the author */

        /* remove the fade effect */
        quote.classList.remove("fade");
        author.classList.remove("fade");
        },500);
    }catch (error) {
        quote.innerText = "Failed to load quote.";
        author.innerText = "";
    }
} 

/* when button is clicked run the getQuote function */
button.addEventListener("click", getQuote);

getQuote();



