import {renderCheckout} from './checkout/order summary.js';
import { renderPayment } from './checkout/payment summary.js';
import  '../data/cart-class.js';
import { loadProducts, products } from '../data/products.js';
import { loadCart } from '../data/cart-class.js';
//import '../data/backend.js';


// new Promise((resolve) => {
//    loadProducts(() => {
//       resolve();
//    });
// }).then(() => {
//     renderCheckout();   
//     renderPayment();
// });


Promise.all([
    new Promise((resolve) => {
    loadProducts(() => {
    resolve();
    });
 }),
  new Promise((resolve) => {
     loadCart(() => {
     resolve();
    })
 })
]).then(() => {
  renderCheckout();
  renderPayment();
});


// new Promise((resolve) => {
//     loadProducts(() => {
//     resolve();
//     });
// }).then(new Promise((resolve) => {
//      loadCart(() => {
//      resolve();
//     })
// })).then(() => {
//     renderCheckout();
//     renderPayment();
// })

// loadProducts(() => {
//     loadCart(() => {
        
//     });
// });

