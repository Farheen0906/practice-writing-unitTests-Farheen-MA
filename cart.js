/*
Implement and test a basic shopping cart module. The module should include the
following methods:
1. addItem(cart, item, quantity): Adds an item to the cart.
2. removeItem(cart, item): Removes an item from the cart.
3. getTotalItems(cart): Returns the total number of items in the cart.
*/


let cart =[];
function addItem(cart, item, quantity) {
    for (i = 0; i < quantity; i++) {
        cart.push(item);
       }
     console.log(`Item added to the cart successfully\t item:${item} quantity:${quantity}`);
    return cart;
}

function removeItem(cart, item){
    for (i = 0; i < cart.length && cart.length != 0;) {
        console.log("Checking to remove at index: " + i);
        if (cart[i] === item) {
            console.log(`Removing item ${item} from the cart at index: ${i}`);
            cart.splice(i, 1)
            i = i-1;
        }
        else 
            console.log(`Item ${item} doesnot match at index ${i}`);
            i++
    }
    console.log("Updated cart:" + cart);
    return cart;

}

function getTotalItems(cart){
    console.log("Total number of items in the cart:" + cart.length);
    return cart.length;
}

addItem(cart, "apple", 1);
addItem(cart, "banana", 3);
addItem(cart, "grape", 2);
addItem(cart, "banana", 1);
getTotalItems(cart);
console.log("Items in the cart:");
console.log(cart);
// const fruits = ['apple', 'banana', 'banana', 'banana', 'grape', 'grape', 'banana']; 
removeItem(cart, "banana");
// const fruits = ['apple', 'grape', 'grape'];
getTotalItems(cart);

module.exports = { addItem, removeItem, getTotalItems };


