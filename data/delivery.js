export const deliveryOptions = [
 {
    id: '1' , 
    days: 7 , 
    priceCents: 0 
 },

 {
    id: '2' , 
    days: 3 ,
    priceCents : 499 
 },

  {
    id: '3' , 
    days:1 , 
    priceCents : 999 
 }
];


export function formatOptionDate(deliveryOption){


   const today = dayjs(); 
    const deliveryDate = today.add(deliveryOption.days, 'days'); 

    // ✅ FIX: save the formatted date string
    const formattedDate = deliveryDate.format('dddd, MMMM D'); 

    // ✅ FIX: check cents (number), not the string from toFixed
    const priceMsg =
      deliveryOption.priceCents === 0
        ? 'FREE'
        : `$${(deliveryOption.priceCents / 100).toFixed(2)}`; 

        return {formattedDate , priceMsg};

}