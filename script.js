const userInput = document.getElementById("userInput");

let searchBtn = document.getElementById("search-button");

let suggestionList = document.getElementById("suggestionsList");

let moviePoster = document.getElementById("moviePoster");

let movieName = document.getElementById("moviename");
let movieYear = document.getElementById("movieyear");

let directorName = document.getElementById("directorname");

let cast = document.getElementById("cast");

let genre = document.getElementById("genre");

let imdbRating = document.getElementById("rating");

let moviePlot = document.getElementById("movieplot");

let movieWindow = document.querySelector(".movieWindow");

let nameTitle = document.getElementById("name");



const apikey = "a5403f6d";
searchBtn.addEventListener('click',()=> {
 

    customUrl = "https://www.omdbapi.com/?t="+userInput.value +"&apikey="+ apikey;

    fetch(customUrl)
    .then(Response => Response.json())
    .then(data => {
        movieWindow.style.display = "flex";
        moviePoster.src = data.Poster;
        directorName.innerHTML = data.Director;
        cast.innerHTML = data.Actors;
        genre.innerHTML = data.Genre;
        imdbRating.innerHTML = data.imdbRating;
        movieName.innerHTML = data.Title;
        movieYear.innerHTML = data.Year;
        moviePlot.innerHTML = data.Plot;
    })
    nameTitle.style.display = "none";
})




userInput.addEventListener('input',()=>{
        if(userInput ===""){
            suggestionList.style.display = "none";
            return;
        }


        customUrl = "https://www.omdbapi.com/?s="+userInput.value +"&apikey="+ apikey;
        fetch(customUrl)
        .then(Response => Response.json())
        .then(data =>{
            suggestionList.innerHTML = "";

            if(data.Response === "True"){
                suggestionList.style.display = "block";

                data.Search.forEach(movie => {
                    let listItem = document.createElement('li');

                    listItem.textContent = movie.Title + "(" + movie.Year + ")";

                    listItem.addEventListener('click' , ()=> {
                        userInput.value = movie.Title;
                        suggestionList.style.display = "none";
                        searchBtn.click();
                    })


                    suggestionList.appendChild(listItem);
                })
            }else {
                suggestionList.style.display = "none";
            }
           

        })
})