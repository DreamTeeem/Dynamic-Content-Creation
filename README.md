
# Lab 1: Dynamic Content Creation

## Reflection Questions

### 1. How did you dynamically create and append new elements to the DOM?

I used `document.createElement()` to create new list items and buttons for the shopping cart. I then used `appendChild()` to display the products and their Remove buttons on the webpage.

### 2. What steps did you take to ensure accurate updates to the total price?

I created an `updateTotalPrice()` function that adds the product price to the total when an item is added. When removing an item, the function subtracts its price. I used `toFixed(2)` to display the total with two decimal places.

### 3. How did you handle invalid input for product name or price?

I used an `if` statement to check for empty product names, missing prices, and prices that were zero or negative. When an input was invalid, the application displayed an alert and prevented the product from being added.

### 4. What challenges did you face when implementing the remove functionality?

The remove functionality required connecting each product's Remove button to the correct list item. I used `event.target.closest("li")` to find the product and `item.remove()` to delete it. I also made sure the product price was subtracted from the total.
