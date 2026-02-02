import {
  cart,
  getTotalQuantity,
  getTotalPrice,
  removeFromCart
} from '../../data/cart.js';

import { products } from '../../data/products.js';
import { deliveryOptions, formatOptionDate } from '../../data/delivery.js';
import { renderPayment } from './payment summary.js';

export function renderCheckout() {
  let summaryRendering = '';
 const total_quantity = getTotalQuantity();
  const total_price = getTotalPrice();

  cart.forEach((cartItem) => {
    let name, image, price, orderQuantity, ID;

    for (let i = 0; i < products.length; i++) {
      if (products[i].id === cartItem.id) {
        name = products[i].name;
        image = products[i].image;
        price = products[i].priceCents;
        orderQuantity = cartItem.quantity;
        ID = products[i].id;

        // get selected delivery option
        let deliveryOptionElement;
        deliveryOptions.forEach((option) => {
           console.log(option.id , cartItem.deliveryOptionID);
          if (option.id === cartItem.deliveryOptionID) {
            console.log('success');
            deliveryOptionElement = option;
          }
        });

        let object = formatOptionDate(deliveryOptionElement);
        const date = object.formattedDate;

        // build delivery options HTML
        let deliveryOptionsHTML = `
          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
        `;

        deliveryOptions.forEach((deliveryOption) => {
          const optionObject = formatOptionDate(deliveryOption);
          const isChecked = deliveryOption.id === cartItem.deliveryOptionID;

          deliveryOptionsHTML += `
            <div class="delivery-option">
              <input type="radio"
                ${isChecked ? 'checked' : ''}
                class="delivery-option-input js-delivery-option-input"
                data-product-id="${ID}"
                data-delivery-option-id="${deliveryOption.id}"
                name="delivery-${ID}">
              <div>
                <div class="delivery-option-date">
                  ${optionObject.formattedDate}
                </div>
                <div class="delivery-option-price">
                  ${optionObject.priceMsg}
                </div>
              </div>
            </div>
          `;
        });

        deliveryOptionsHTML += `</div>`;

        // build order HTML
        summaryRendering += `
            <div class="cart-item-container js-cart-product-${ID}">
              <div class="delivery-date js-delivery-date-${ID}">
                Delivery date: ${date}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image" src="${image}">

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
                    <span class="delete-quantity-link link-primary js-delete-link"
                      data-product-id="${ID}">
                      Delete
                    </span>
                  </div>
                </div>

                ${deliveryOptionsHTML}
              </div>
            </div>
          </div>
        `;
      }
    }
  });


  // 1️⃣ Render HTML
  document.querySelector('.js-order-summary').innerHTML = summaryRendering;

  // 2️⃣ Attach delete buttons
  document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productid = link.dataset.productId;
      removeFromCart(productid);
      renderPayment();
      renderCheckout(); // rerender
    });
  });

  // 3️⃣ Attach delivery option radios
  document.querySelectorAll('.js-delivery-option-input').forEach((radio) => {
    radio.addEventListener('change', () => {
      const productId = radio.dataset.productId;
      const deliveryOptionId = radio.dataset.deliveryOptionId;

      cart.forEach((item) => {
        if (item.id === productId) {
          item.deliveryOptionID = deliveryOptionId;
        }
      });
      renderPayment();
      renderCheckout(); // rerender to update delivery date
    });
  });

  // 4️⃣ Attach place order button
  const placeOrderBtn = document.querySelector('.place-order-button');
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', () => {
      localStorage.removeItem('cart'); // clear cart
      cart.length = 0; // empty cart array
      renderCheckout(); // rerender empty checkout
    });
  }
}


