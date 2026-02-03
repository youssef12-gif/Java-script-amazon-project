import { addProduct , cart } from "../../data/cart.js";


describe('test suite: cart tests' , () => {
     

    it('cart length' , () => {

     expect((cart.length)).toEqual(0);
    });
    
});