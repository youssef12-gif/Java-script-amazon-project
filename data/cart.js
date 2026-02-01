import { products } from "./products.js";

export const cart = [
 {
  id:"e43638ce-6aa0-4b85-b27f-e1d07eb678c6" , 
   quantity: 1
} , 

{
    id:"15b6fc6f-327a-4ec4-896f-486349e85a3d" , 
   quantity: 1
} , 

{
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e" , 
   quantity: 1
}
];


export function addProduct(prID){
   let isFound = false;

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === prID) {
        cart[i].quantity++;
        isFound = true;
        break;
      }
    }

    if (!isFound) {
      cart.push({
        id: prID,
        quantity: 1
      });
    }
}

export function getTotalQuantity(){
  let totalQuantity = 0;

  for (let i=0 ; i<cart.length ; i++){
    totalQuantity += cart[i].quantity;
  }

  return totalQuantity;
}

export function getTotalPrice(){
  let price = 0;

  for (let i=0 ; i<cart.length ; i++){
     for(let j=0 ; j<products.length; j++){
        if(cart[i].id === products[j].id){
            price += (cart[i].quantity * products[j].priceCents);
            break;
        }
     }
  }

  return (price / 100).toFixed(2);
}
