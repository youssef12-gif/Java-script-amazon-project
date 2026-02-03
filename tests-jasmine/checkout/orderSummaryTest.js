import { renderCheckout } from "../../scripts/checkout/order summary.js";
import { loadFromStorage } from "../../data/cart.js";

describe('test suite: order summary test', () => {
  it('renderCheckout Test', () => {

    document.body.innerHTML = `
      <div class="js-order-summary"></div>
    `;

    spyOn(localStorage , 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        id: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
        quantity: 1,
        deliveryOptionID: '1'
      }]);
    });

    loadFromStorage();
    renderCheckout();
  });
});
