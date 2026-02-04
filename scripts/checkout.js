import {renderCheckout} from './checkout/order summary.js';
import { renderPayment } from './checkout/payment summary.js';
import  '../data/cart-class.js';
import { loadProducts } from '../data/products.js';
//import '../data/backend.js';


loadProducts(() => {
  renderCheckout();   
renderPayment();
});
// initial render
