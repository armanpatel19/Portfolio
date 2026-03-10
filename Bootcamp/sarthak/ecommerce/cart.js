export function addToCart(product){
  let card =  JSON.parse(localStorage.getItem('card')) || [];

    card.push(product);
    localStorage.setItem('card',JSON.stringify(card));
    console.log(card)
}

export function RemoveCard(product) {
  let card = JSON.parse(localStorage.getItem('card')) || [];
  let arr=card.findIndex((element)=>product.id===element.id)
  // console.log(arr)
  card.splice(arr,1);
  localStorage.setItem('card',JSON.stringify(card));
  console.log(card);
}


function getCard(){
    let Cards=JSON.parse(localStorage.getItem('card'))||[];
    console.log(Cards);


    const divElemen = document.querySelector('.card-container')
 divElemen.innerHTML="";

    Cards.forEach((data)=> {
    
  


    const usercard = document.createElement('div');
    usercard.classList.add('user-card');

    const cardImage = document.createElement('img');
    cardImage.src=data.image;

    const cardTitle = document.createElement('h3');
    cardTitle.textContent=data.title;

    const cardId = document.createElement('h3');
    cardId.textContent=data.id;
    cardId.classList.add('id');

    const cardPrice = document.createElement('h3');
    cardPrice.textContent=data.price;

    const cardCat = document.createElement('h3');
    cardCat.textContent=data.category;

    const cartButton = document.createElement('button');
    cartButton.classList.add('btn2');
    cartButton.textContent='remove to cart';

    const breakLine = document.createElement('br');

    const detailsButton = document.createElement('button');
    detailsButton.classList.add('btn3');
    detailsButton.textContent='view details';


    usercard.appendChild(cardImage);
    usercard.appendChild(cardTitle);
    usercard.appendChild(cardId);
    usercard.appendChild(cardPrice);
    usercard.appendChild(cardCat);
    usercard.appendChild(cartButton);
    usercard.appendChild(breakLine);
    usercard.appendChild(detailsButton);

    divElemen.appendChild(usercard);


    cartButton.addEventListener("click",function(){
      RemoveCard(data);
      getCard();
    })


    });
}

getCard();
