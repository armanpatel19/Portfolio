import {addToCart,RemoveCard} from "./cart.js"
// import {getCardDetails} from"./view.js"

const divElement = document.querySelector('.card-container')
// const cartbtn=document.getElementById('cart')


        async function data() {

            fetch(`https://fakestoreapi.com/products`)
                .then(res => { return res.json() })
                .then(json => {
                    console.log(json)
                    divElement.innerHTML=""
                    json.forEach((json)=>{
                        displayUser(json, "afterbegin", 'other');
                    })
                   
                })
        }

 let card=[];

// function addToCart(product) {
//     card.push(product);
//     console.log(card);
// }

function displayUser(data, pos, className = '') {

let count;
    const usercard = document.createElement('div');
    usercard.classList.add('user-card');

    const cardImage = document.createElement('img');
    cardImage.src=data.image;

    const cardTitle = document.createElement('h3')
    cardTitle.textContent=data.title;

    const cardId = document.createElement('h3')
    cardId.textContent=data.id;
    cardId.classList.add('id');

    const cardPrice = document.createElement('h3')
    cardPrice.textContent=data.price;

    const cardCat = document.createElement('h3')
    cardCat.textContent=data.category;

    const cardquantity=document.createElement('h4')
    cardquantity.innerHTML='Quantity'




    const cartButton = document.createElement('button')
    cartButton.classList.add('btn2');
    if(count=0){
    cartButton.textContent='remove to cart';
    }
    else{
        cartButton.textContent='add to cart'
    }



    const detailsButton = document.createElement('button')
    detailsButton.classList.add('btn3');
    detailsButton.textContent='view details';

const viewA=document.createElement('a');


    usercard.appendChild(cardImage);
    usercard.appendChild(cardTitle);
    usercard.appendChild(cardId);
    usercard.appendChild(cardPrice);
    usercard.appendChild(cardquantity)
    usercard.appendChild(cardCat);
    usercard.appendChild(cartButton);
    usercard.appendChild(detailsButton);
    

    divElement.appendChild(usercard);
    count=0;

    cartButton.addEventListener("click",function(){
        if(cartButton.textContent=="add to cart"){
            cartButton.textContent='remove to cart'
            addToCart(data)
            
            count=1
        }
        else if(cartButton.textContent=="remove to cart"){
            cartButton.textContent='add to cart'
            RemoveCard(data)
            count=0
        }
    })
     

    detailsButton.addEventListener("click",function(event){
        event.preventDefault();
       window.location.href=`view.html?id=${data.id}`
   
    })


}
        data();

      
        const selectMovieGenre = document.getElementById('genreForm');
const genre1 = document.getElementById('genres');

fetch('https://fakestoreapi.com/products/categories')
    .then(res => res.json())
    .then(json => {
        console.log(json)
        json.forEach((genre) => {
            const option = document.createElement("option");
            option.text = genre;
            option.value = genre;
            genre1.add(option);
        })
    })

    genre1.addEventListener("change",()=>{
        fetch(`https://fakestoreapi.com/products/category/${genre1.value}` )
        .then(res=>res.json())
        .then(json=> {
            console.log(json)
            divElement.innerHTML="";
            json.forEach((json)=>{
            // divElement.innerHTML="";
            displayUser(json, "afterbegin", 'other');
        })
    })
})


