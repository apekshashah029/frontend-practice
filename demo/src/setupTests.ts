import '@testing-library/jest-dom';


// Custom assertion to check if a number is even 
expect.extend({
     toBeEven(received) {
       const pass = received % 2 === 0;
       return {
         message: () => `expected ${received} to be even`,
         pass,
       };
     },
});