const divElement = document.querySelector('#card-container')
const divElement1 = document.querySelector('#card-container1')
const divElement2= document.querySelector('#card-container2')
const divElement3 = document.querySelector('#card-container3')
const divElement4 = document.querySelector('#card-container4')
let divName=""


const arrow=document.createElement('div');
arrow.classList.add('arrowclass');
const p=document.createElement('p')
p.textContent='>'
arrow.appendChild(p)



async function data() {

       fetch(`https://api.themoviedb.org/3/movie/now_playing?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
            .then(res => { return res.json() })
            .then(json => {
                json.results.forEach((json) => {
                   divName=divElement;
                displayUser(json, "afterbegin", 'other',divName); 
               });
                      
       })
     }
    //  let cardarray=[]

function displayUser(data, pos, className = '',divName) {
console.log(data)
    const usercard = document.createElement('div');
    usercard.classList.add('user-card');

    const cardImage = document.createElement('img');
    cardImage.src=`https://image.tmdb.org/t/p/w500/${data.poster_path}`;
    // cardarray.push(cardImage.src);

    const cardTitle = document.createElement('h3')
    cardTitle.textContent=data.title;

    const cardId = document.createElement('h3')
    cardId.textContent=data.id;
    cardId.classList.add('id');

    usercard.appendChild(cardImage);
    usercard.appendChild(cardTitle);
    usercard.appendChild(cardId);
    divName.appendChild(arrow)
    divName.appendChild(usercard);


    usercard.addEventListener("click",(event)=>{
        event.preventDefault()
        window.location.href=`ankita1.html?id=${data.id}`
      
     });
}

data();

const input = document.querySelector('.inp')
   
    const searchbtn = document.querySelector('#right')

    searchbtn.addEventListener('click',function(){

    async function searchbtn1() {
         const request = await fetch(`https://api.themoviedb.org/3/search/movie?api_key=ba134a9d9f701c28159bbceebd9c9a9b&query=${input.value}`)
         const data1 = await request.json()
         console.log(data1)
    }
    window.location.href = "imdb1.html";
    searchbtn1()
 })

 async function api2() {
        const request = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
        const data2 = await request.json()
        .then(json => {
            json.results.forEach((json) => {
                console.log(json)
                divName=divElement1;
                    displayUser(json, "afterbegin", 'other',divName); 
    
            });            
    })
    }
    api2()

    async function api3() {
            const request = await fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
            const data3 = await request.json()
            .then(json => {
                json.results.forEach((json) => {
                    divName=divElement2;
                        displayUser(json, "afterbegin", 'other',divName); 
                });            
        })
        }
        api3()

        async function api4() {
                const request = await fetch(`https://api.themoviedb.org/3/movie/upcoming?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
                const data4 = await request.json()
                .then(json => {
                    json.results.forEach((json) => {
                        divName=divElement3;
                            displayUser(json, "afterbegin", 'other',divName);  
                    });            
            })
            }
            api4()

        function swapbtn()  {
            
            async function api5() {
                const request = await fetch(`https://api.themoviedb.org/3/trending/all/{time_window}?api_key=ba134a9d9f701c28159bbceebd9c9a9b`)
                const data5 = await request.json()
                .then(json => {
                    json.results.forEach((json) => {
                        divName=divElement4;
                            displayUser(json, "afterbegin", 'other',divName);  
                    });            
            })
            }
            api5()
        }

        swapbtn()
        arrow.addEventListener('click', function() {
            const scrollAmount = 1370;  
            divElement.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          });


        