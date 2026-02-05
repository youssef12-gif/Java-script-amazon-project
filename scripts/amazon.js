import {cart} from '../data/cart-class.js'
import { products , loadProductsFetch } from '../data/products.js';



loadProductsFetch().then(() => {
  renderProductsGrid();
})
//generating html that sotres all the products to render it

export function renderProductsGrid(){
  let productrendering = '';

    products.forEach((product , index) => {
    const html= `
        <div class="product-container">
              <div class="product-image-container">
                <img class="product-image"
                  src=${product.image}>
              </div> 

                <div class="product-name limit-text-to-2-lines">
                ${product.name}
              </div>

                <div class="product-rating-container">
                <img class="product-rating-stars"
                  src="${product.getStarsURL()}">
                <div class="product-rating-count link-primary">
                  ${product.rating.count}
                </div>
              </div>

              <div class="product-price">
                $${product.getPrice()}
              </div>


              <div class="product-quantity-container">
                <select>
                  <option selected value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>
                ${product.extraInfo()} 

              <div class="product-spacer"></div>

              <div class="added-to-cart">
                <img src="images/icons/checkmark.png">
                Added
              </div>

              <button class="add-to-cart-button button-primary "  
              data-product-id="${product.id}">
                Add to Cart
              </button>
            </div>
          </div>
      `;

      productrendering += html;
    });

    document.querySelector('.products-grid').innerHTML = productrendering;

    //adding to the cart 

    //cart-quantity

    function updateCartQuantity(){
      const qtyElement = document.querySelector('.cart-quantity');
        qtyElement.innerHTML = Number(qtyElement.innerHTML) + 1;
    }


    document.querySelectorAll('.add-to-cart-button').forEach((button) => {
      button.addEventListener('click', () => {


        const prID = button.dataset.productId; 
        
        updateCartQuantity();
        cart.addProduct(prID);
      });
    });
}