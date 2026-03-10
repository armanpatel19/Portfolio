let popular=document.querySelector(".movie-cards-2")
let upcoming=document.querySelector(".movie-cards-4")
let nowplaying=document.querySelector(".movie-cards-3")
let moviecards=document.querySelector(".movie-cards")
let division=document.querySelector(".iframe")

let divelement=""

function getidfromURL(){
    const params=new URLSearchParams(window.location.search)
   return params.get("id")
    // console.log(params.get("id"))
    }
  const movieid =getidfromURL()
  fetchURL(movieid);
async function fetchURL(id){
const request=await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
 const data=await request.json()
    //console.log(data)
   moviedetails(data);
  

   fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
  .then(res => { return res.json()})
  .then(json => {
      json.results.forEach((json) => {
         console.log(json.key) 

         let youtubeurl = `https://www.youtube.com/embed/${json.key}`
         console.log(youtubeurl)

         let iframe=document.createElement("iframe")
        iframe.src=youtubeurl;
        division.appendChild(iframe)


      
     });

    })
  }

  function moviedetails(data ,divname=""){

    // moviecards.innerHTML=""
    let moviecards=document.querySelector(".movie-cards")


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
            cardorgname.textContent= `Original Name: ${data.original_name}`;
        
            usercard.appendChild(cardImage);
            usercard.appendChild(cardTitle);
            usercard.appendChild(cardId);
            usercard.appendChild(cardgender);
            usercard.appendChild(cardcharacter);
            usercard.appendChild(cardorgname);
            divelement.appendChild(usercard);

  
          }