import {
  cart,
  addProduct,
  getTotalQuantity,
  getTotalPrice,
  removeFromCart
} from '../data/cart.js';

import { products } from '../data/products.js';

renderingOrders();


function renderingOrders() {
  let summaryRendering = '';
  let firstPassed = false;
  const total_quantity = getTotalQuantity();
  const total_price = getTotalPrice();

  cart.forEach((Product) => {
    let name, image, price, orderQuantity, ID;

    for (let i = 0; i < products.length; i++) {
      if (products[i].id === Product.id) {
        name = products[i].name;
        image = products[i].image;
        price = products[i].priceCents;
        orderQuantity = Product.quantity;
        ID = products[i].id;


         summaryRendering += `
          <div class="order-summary">
            <div class="cart-item-container js-cart-product-${ID}">
              <div class="delivery-date">
                Delivery date: Tuesday, June 21
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${name}
                  </div>
                  <div class="product-price">
                    ${(price / 100).toFixed(2)}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label">${orderQuantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                      Update
                    </span>
                    <span class="delete-quantity-link link-primary"
                    data-product-id="${ID}">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  <div class="delivery-option">
                    <input type="radio" checked
                      class="delivery-option-input"
                      name="${ID}">
                    <div>
                      <div class="delivery-option-date">
                        Tuesday, June 21
                      </div>
                      <div class="delivery-option-price">
                        FREE Shipping
                      </div>
                    </div>
                  </div>
                  <div class="delivery-option">
                    <input type="radio"
                      class="delivery-option-input"
                      name="${ID}">
                    <div>
                      <div class="delivery-option-date">
                        Wednesday, June 15
                      </div>
                      <div class="delivery-option-price">
                        $4.99 - Shipping
                      </div>
                    </div>
                  </div>
                  <div class="delivery-option">
                    <input type="radio"
                      class="delivery-option-input"
                      name="${ID}">
                    <div>
                      <div class="delivery-option-date">
                        Monday, June 13
                      </div>
                      <div class="delivery-option-price">
                        $9.99 - Shipping
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
        
        }
      }
    }
    );

  const paymentSummary = 
            `<div class="payment-summary">
              <div class="payment-summary-title">
                Order Summary
              </div>

              <div class="payment-summary-row">
                <div>Items (${total_quantity}):</div>
                <div class="payment-summary-money">$${total_price}</div>
              </div>

              <div class="payment-summary-row">
                <div>Shipping &amp; handling:</div>
                <div class="payment-summary-money">$4.99</div>
              </div>

              <div class="payment-summary-row subtotal-row">
                <div>Total before tax:</div>
                <div class="payment-summary-money">$47.74</div>
              </div>

              <div class="payment-summary-row">
                <div>Estimated tax (10%):</div>
                <div class="payment-summary-money">$4.77</div>
              </div>

              <div class="payment-summary-row total-row">
                <div>Order total:</div>
                <div class="payment-summary-money">$52.51</div>
              </div>

              <button class="place-order-button button-primary">
                Place your order
              </button>
            </div>
          `;

          summaryRendering +=  paymentSummary;


   document.querySelector('.checkout-grid').innerHTML = summaryRendering;

   console.log(cart);

   const OrderElement = document.querySelectorAll('.delete-quantity-link');

   OrderElement.forEach((link) => {
    link.addEventListener('click', () => {
      const productid = link.dataset.productId;

      removeFromCart(productid);

      renderingOrders();

      // const container = document.querySelector(`.js-cart-product-${productid}`);
      // container.remove();
    });
  });

          
}


 