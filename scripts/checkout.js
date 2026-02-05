import {renderCheckout} from './checkout/order summary.js';
import { renderPayment } from './checkout/payment summary.js';
import  '../data/cart-class.js';
import  '../data/products.js';
import { loadCart } from '../data/cart-class.js';
import { loadProductsFetch } from '../data/products.js';
//import '../data/backend.js';


 async function loadPage(){
     try{
       await loadProductsFetch();

       await new Promise((resolve) => {
               loadCart(() => {
               resolve();
               })
            })

      renderCheckout();
      renderPayment();
     } catch(error){
          console.log('ERRORRR');
     }
   
}

 loadPage();
// new Promise((resolve) => {
//    loadProducts(() => {
//       resolve();
//    });
// }).then(() => {
//     renderCheckout();   
//     renderPayment();
// });


// Promise.all([
//    loadProductsFetch(),
//   new Promise((resolve) => {
//      loadCart(() => {
//      resolve();
//     })
//  })
// ]).then(() => {
//   renderCheckout();
//   renderPayment();
// });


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

