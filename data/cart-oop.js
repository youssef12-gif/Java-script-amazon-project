import { addProduct } from "./cart.js";
import { deliveryOptions } from "./delivery.js";
import { products } from "./products.js";





export function getTotalQuantity(){
  return cart.reduce((total, item) => total + item.quantity, 0);
}

export function getTotalPrice(){
  let price = 0;

  for (let i = 0; i < cart.length; i++){
     for(let j = 0; j < products.length; j++){
        if(cart[i].id === products[j].id){
            price += cart[i].quantity * products[j].priceCents;
            break;
        }
     }
  }

  return price;
}

export function getTotalShipping(){
   let shipping = 0;

   for(let i=0  ; i<cart.length ; i++){
       for(let j =0 ; j < deliveryOptions.length; j++){
          if(cart[i].deliveryOptionID === deliveryOptions[j].id){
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


 

