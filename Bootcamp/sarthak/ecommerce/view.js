function getidFromURL(){
const para = new URLSearchParams(window.location.search)
return para.get("id")
}

const productid=getidFromURL();
fetchURL(productid)

async function fetchURL(id) {
  const request=await fetch(`https://fakestoreapi.com/products/${id}`)
  const data=await request.json()
  getCardDetails(data)
}

 

function getCardDetails(data){
 
  
  
  
      const divElemen = document.querySelector('.card-container')
   divElemen.innerHTML="";
  
      
      
    
  
  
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
  
  
  
      
  }
  
  