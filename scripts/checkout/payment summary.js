import {
  cart,
  getTotalQuantity,
  getTotalPrice,
  removeFromCart,
  getTotalShipping , 
  fixedMoney
} from '../../data/cart.js';

import { products } from '../../data/products.js';


export function renderPayment(){

  const total_quantity = getTotalQuantity();
  const total_price = getTotalPrice();
  const total_shipping = getTotalShipping();

  const total_before_taxes = total_price + total_shipping;

  const estimatedTaxes =(0.1 * total_before_taxes) ;

  const total_after_taxes = (total_before_taxes + estimatedTaxes );


  const paymentSummaryHTML = `
      <div class="payment-summary-title">
        Order Summary
      </div>

      <div class="payment-summary-row">
        <div>Items (${total_quantity}):</div>
        <div class="payment-summary-money">$${fixedMoney(total_price)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${fixedMoney(total_shipping)}</div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${fixedMoney(total_before_taxes)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${fixedMoney(estimatedTaxes)}</div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${fixedMoney(total_after_taxes)}</div>
      </div>

        <button class="place-order-button button-primary">
        Place your order
      </button>
    </div>
  `;

  document.querySelector('.js-payment-summary').innerHTML = paymentSummaryHTML;
}


