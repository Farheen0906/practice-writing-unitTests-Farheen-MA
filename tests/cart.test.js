/*
Example Scenarios for Testing:
1. addItem
○ Positive: Add a new item with a valid name and quantity.
○ Negative: Add an item with a negative quantity.
○ Edge Case: Add an item with a quantity of 0.
2. removeItem
○ Positive: Remove an existing item from the cart.
○ Negative: Attempt to remove an item not in the cart.
○ Edge Case: Remove the last item from the cart.
3. getTotalItems
○ Positive: Calculate the total number of items correctly.
○ Negative: Handle an empty cart.
○ Edge Case: Calculate with large quantities.
*/

const { addItem, removeItem, getTotalItems } = require("../cart");


describe("Shopping Cart Tests", () => {

describe("addItem test", function() {
   test("should add item to cart", function() {
    expect(addItem([], "apple", 2)).toEqual(["apple", "apple"]);
   });
   test("quantity should be a positive number", function() {
    expect(addItem([], "banana", -1)).toEqual([]);
   });
   test("quantity should be greater than zero", function() {
    expect(addItem([], "grape", 0)).toEqual([]);
   });
});

describe("removeItem test", function() {
   test("Positive: should remove the item from the cart", function() {
      let cart = ["apple", "apple", "banana"];
    expect(removeItem(cart, "apple")).toEqual(["banana"]);
   });
   test("Negative: Item not in the cart", function() {
      let cart = ["apple", "banana"];
    expect(removeItem([], "grape")).toEqual([]);
   });
   test("Edge Case: Remove the last item from the cart", function() {
       let cart = ["apple"];
    expect(removeItem(cart, "apple")).toEqual([]);
   });
});
describe("getTotalItems Test", function() {
   test("Positive: return total number of items", function() {
      let cart = ["apple", "apple", "banana"];
      expect(getTotalItems(cart)).toBe(3);
    });
   test("Negative: empty cart", function(){
      let cart = [];
      expect(getTotalItems(cart)).toBe(0);
    });

    test("Edge Case: large cart", function(){
      let cart = new Array(1000).fill("apple");
      expect(getTotalItems(cart)).toBe(1000);
    });

  });

});









    

 