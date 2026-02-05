import { addProduct } from "./cart.js";
import { deliveryOptions } from "./delivery.js";
import { products } from "./products.js";



export class Cart{
    cartItems;
    #localStorageKey ;

    constructor(localStorageKey){
        this.#localStorageKey = localStorageKey;

        this.#loadFromStorage();
    }
    
     #loadFromStorage(){
      this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
    }

     saveToStorage(){
      localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    }


      addProduct(prID){
      let isFound = false;
      for(let i=0; i < this.cartItems.length; i++){
        if(this.cartItems[i].id === prID){
          this.cartItems[i].quantity++;
          isFound = true;
          break;
        }
      }
      if(!isFound){
        this.cartItems.push({id: prID, quantity: 1, deliveryOptionID: '2'});
      }
      this.saveToStorage();
    }


     removeFromCart(productID){
      this.cartItems = this.cartItems.filter(item => item.id !== productID);
      this.saveToStorage();
    }


};



export let cart = new Cart('cart-oop');

export function getTotalQuantity(){
  return cart.cartItems.reduce((total, item) => total + item.quantity, 0);
}

export function getTotalPrice(){
  let price = 0;

  for (let i = 0; i < cart.cartItems.length; i++){
     for(let j = 0; j < products.length; j++){
        if(cart.cartItems[i].id === products[j].id){
            price += cart.cartItems[i].quantity * products[j].priceCents;
            break;
        }
     }
  }

  return price;
}

export function getTotalShipping(){
   let shipping = 0;

   for(let i=0  ; i<cart.cartItems.length ; i++){
       for(let j =0 ; j < deliveryOptions.length; j++){
          if(cart.cartItems[i].deliveryOptionID === deliveryOptions[j].id){
            shipping+= deliveryOptions[j].priceCents;
            break;
          }
       }
   }

   return shipping ;
}



export function fixedMoney(price){
  return (Math.round(price)/100).toFixed(2);
}




export function loadCart(fun){
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load' , () => {

  console.log('Added Cart succesfully');

  console.log(xhr.response);

 fun();
 
})

 xhr.open('GET' , 'https://supersimplebackend.dev/cart');
 xhr.send();

}

