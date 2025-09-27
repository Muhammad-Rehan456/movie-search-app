let input = document.querySelector("input");
let searchBtn = document.querySelector("#search");
let movieName = document.querySelector("#name");
let release = document.querySelector("#release");
let rank = document.querySelector("#rank");
let image = document.querySelector("img");
let container = document.querySelector("#movies");









let savedMovies = JSON.parse(localStorage.getItem("movies")) || [];

if(savedMovies.length> 0 ){
  renderMovie(savedMovies);
}



searchBtn.addEventListener("click", function () {
  let inputVal = input.value.trim();   
  if (!inputVal) {
    alert("Please enter a movie name");  
    return;
  }

  let url = `https://imdb.iamidiotareyoutoo.com/search?q=${inputVal}`;
  apiMovie(url);
});

async function apiMovie(url) {
  try {
    let data = await fetch(url);
    let response = await data.json();
   
let movie = response.description || [];

renderMovie(movie);

localStorage.setItem("movies",JSON.stringify(movie));







    console.log("Full Response:", response);
    console.log(response.description[0]["#TITLE"]);
    console.log(response.description[0]["#YEAR"]);
    console.log(response.description[0]["#RANK"]);
// movieName.textContent = response.description[0]["#TITLE"];
// release.textContent = response.description[0]["#YEAR"];
// rank.textContent = response.description[0]["#RANK"];
// image.src = response.description[0]["#IMG_POSTER"];
    
    

  } catch (error) {
    console.error("Error fetching data:", error);
  }
}



function renderMovie(currMovie){
  container.textContent = "";

currMovie.forEach(function(det){
  let card = document.createElement("div");
  card.innerHTML = `<div class="movie-card">
          <div class="movie-poster">
            <img src="${det ["#IMG_POSTER"]}[ alt="Inception" />
          </div>
          <div class="movie-info">
            <div>
              <h2 id="name">${det ["#TITLE"] || `No title`}</h2>
              <div class="movie-meta">
                <span id="release">Release on : ${det ["#YEAR"] || 'year not found'}</span>
                
                <span>Rank: <span id="rank">${det["#RANK"] || 'rank not found'}</span> </span>
              </div>
              <p class="movie-desc">
                A thief who steals corporate secrets through dream-sharing
                technology is tasked with planting an idea into the mind of a
                CEO.
              </p>
            </div>
            <a
              href="https://www.imdb.com/title/${det["#IMDB_ID"]}"
              target="_blank"
              class="btn"
              >View Details</a
            >
          </div>
        </div>`

        container.appendChild(card);
})



}