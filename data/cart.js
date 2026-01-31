export const cart = [];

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
