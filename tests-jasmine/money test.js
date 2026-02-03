import { fixedMoney } from "../javascript-amazon-project/data/cart.js";

describe('test suite: format currency' , () => {
    it('convert cents into dollars' , () => {
        expect(fixedMoney(2095).toString()).toEqual('20.95');
    });

    it('convert 0 to dolars' , () => {
        expect(fixedMoney(0).toString()).toEqual('0.00');
    });

    it('round up to the nearest cent and convert it to dollars', () => {
       expect(fixedMoney(2000.5).toString()).toEqual('20.01');
    });
});