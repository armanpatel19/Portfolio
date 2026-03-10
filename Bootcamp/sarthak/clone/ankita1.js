let popular=document.querySelector(".movie-cards-2")
let upcoming=document.querySelector(".movie-cards-4")
let nowplaying=document.querySelector(".movie-cards-3")

let divelement=""

function getidfromURL(){
    const params=new URLSearchParams(window.location.search)
   return params.get("id")
    // console.log(params.get("id"))
    }
  const movieid =getidfromURL()
  fetchURL(movieid);
async function fetchURL(id){
const request=await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=a0589594b38005713d649b5a40c2d86b`)
 const data=await request.json()
    //console.log(data)
   moviedetails(data);
  
  }

  function moviedetails(data ,divname=""){

    let moviecards=document.querySelector(".movie-cards")
    // moviecards.innerHTML=""


    let card=document.createElement("div")
    card.classList.add("main");

    let Image = document.createElement('img');
    Image.src=`https://image.tmdb.org/t/p/w500/${data.poster_path}`
    console.log(data)

    let title=document.createElement("h1")
    title.textContent=data.title

    let rating =document.createElement("h5")
    rating.textContent=`User Rating-${data.vote_average}`;
    
    let btn1=document.createElement("button")
    btn1.textContent="Favourities❤"

    let over=document.createElement("p")
    over.textContent=`${data.overview}`

    let date=document.createElement("h6")
    date.textContent=`Release Date - ${data.release_date}`

    let overview=document.createElement("h4")
    overview.textContent="Overview"

    let tagline=document.createElement("h3")
     tagline.textContent=`TAGLINE ~" ${data.tagline} "`

    card.appendChild(Image);
    card.appendChild(title);
    card.appendChild(date);
    card.appendChild(rating);
    card.appendChild(btn1);
    card.appendChild(tagline)
    card.appendChild(overview)
    card.appendChild(over);
    
  moviecards.appendChild(card);

  }





  async function api7(id) {
    const request = await fetch(`https://api.themoviedb.org/3/movie/${id}/credits?api_key=a3d4217105538d00ab645ed7a46b9a17`)
    const data4 = await request.json()
    console.log(data4)
    data4.cast.forEach((json) => {

            divelement = celebrity;
            celebrity1(json,divelement)
    
        });            

}
api7(movieid)


let celebrity = document.querySelector("#card-container5")

    function celebrity1(data,divelement){
   
            const usercard = document.createElement('div');
            usercard.classList.add('user-card');
        
            const cardImage = document.createElement('img');
            cardImage.src=`https://image.tmdb.org/t/p/w500/${data.profile_path}`;
        
            const cardTitle = document.createElement('h3')
            cardTitle.textContent=data.name;
        
            const cardId = document.createElement('h3')
            cardId.textContent=data.id;
            cardId.classList.add('id');   

            const cardgender = document.createElement('h3')
            cardgender.textContent = data.gender;

            const cardcharacter = document.createElement('h3')
            cardcharacter.textContent= `Character: ${data.character}`;
            if( cardcharacter.textContent===1){
              sondole.log("Character = Female");
            }
            else if( cardcharacter.textContent==2){
              sondole.log("Character = Male");
            }

            const cardorgname = document.createElement('h3')
            cardorgname.textContent=` Original Name: ${data.original_name}`;
        
            usercard.appendChild(cardImage);
            usercard.appendChild(cardTitle);
            usercard.appendChild(cardId);
            usercard.appendChild(cardgender);
            usercard.appendChild(cardcharacter);
            usercard.appendChild(cardorgname);
            divelement.appendChild(usercard);

  
          }






  function getreviewfromURL(){
    const params=new URLSearchParams(window.location.search)
   return params.get("id")
    // console.log(params.get("id"))
    }
  const reviewid= getreviewfromURL()
  fetchreviewURL(reviewid);
async function fetchreviewURL(id){
const request=await fetch(`https://api.themoviedb.org/3/movie/${id}/reviews?api_key=a0589594b38005713d649b5a40c2d86b`)
 const data=await request.json()
 console.log(data)
 

     review(data)
  
  }

  


  function review(data ){

  let rwcontainer=document.querySelector(".Reviews-section")

//   
// data.results.forEach((review, index) => {
// data.results[0]

// let head = document.createElement("h2");
//   head.textContent = "Review "
// let headbtn=document.createElement("button");
// headbtn.textContent=``



  let rwcard = document.createElement("div");
   rwcard.classList.add("rwcard");

  let authorbtn = document.createElement("button");
  authorbtn.textContent = `A review by ${data.results[0].author}`; // Fallback to "Unknown Author" if no author is provided

  let internalcard = document.createElement("div");
  internalcard.classList.add("internal");

  let des = document.createElement("h5");
  des.textContent = `Written by ${data.results[0].author} on ${new Date(data.results[0].created_at || Date.now()).toLocaleDateString()}`; // Fallback to current date if created_at is missing

  let content = document.createElement("p");
  content.textContent = data.results[0].content || "No content available."; // Fallback if content is missing


  internalcard.appendChild(des)
 // rwcard.appendChild(des);
  internalcard.appendChild(content);
  rwcard.appendChild(authorbtn);
   rwcard.appendChild(internalcard);
 
rwcontainer.appendChild(rwcard);

let i=1;
authorbtn.addEventListener("click",()=>{

  if(i==1){
    internalcard.style.display="block"
i--;

  }

 else if(i==0){
    internalcard.style.display="none"
    i++;
  }
  


})

}



document.querySelector("#readAll").addEventListener("click",(event)=>{
  event.preventDefault()
  window.location.href=`addreview.html?id=${movieid}`

}); 



function getRecomdationfromURL(){
  const params=new URLSearchParams(window.location.search)
 return params.get("id")
  // console.log(params.get("id"))
  }
const reid= getRecomdationfromURL()
fetchreURL(reid);
async function fetchreURL(id){
const request=await fetch(`https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=a0589594b38005713d649b5a40c2d86b`)
const data=await request.json()

console.log(data)
data.results.forEach((data) => {
  // divname=moviecards3
recom(data, "afterbegin");
   
});

  }

  getRecomdationfromURL()



function recom(data,position){

let recommendations=document.querySelector(".recomandation-container");

let recomcard=document.createElement("div")
recomcard.classList.add("recomcard");

let image=document.createElement("img");
image.src=`https://image.tmdb.org/t/p/w500/${data.poster_path}`;


let title=document.createElement("h3")
title.textContent=data.title;


let date=document.createElement("h5")
date.textContent=data.release_date;


recomcard.appendChild(image)
recomcard.appendChild(title)
recomcard.appendChild(date)

recommendations.appendChild(recomcard)





}