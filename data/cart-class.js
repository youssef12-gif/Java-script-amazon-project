class Cart{
    cartItems;
    #localStorageKey ;

    constructor(localStorageKey){
        this.#localStorageKey = localStorageKey;

        this.#loadFromStorage(this.#localStorageKey);
    }
    
     #loadFromStorage(){
      this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey)) || [];
    }

     saveToStorage(){
      localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    }


      addProduct(prID){
      let isFound = false;
      for(let i=0; i<this.cartItems.length; i++){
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



const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-buisness');
        

console.log(cart, businessCart);