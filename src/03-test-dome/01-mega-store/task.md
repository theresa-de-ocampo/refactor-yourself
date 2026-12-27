# Mega Store

Mega Store offers 3 types of discounts.

Implement the _calculateDiscount_ function which should take the total weight of the shopping cart, the total price, and the discount type. It should return the final discounted price based on the discount schemes as shown in the promotional video below.

<video controls width="800" title="Excel Transformation">
  <source src="discount-logic.webm" type="video/webm">
  Your browser does not support the video tag.
</video>

```javascript
import React from "react";
import { createRoot } from "react-dom/client";

const PriceCalculator = () => {
  return (
    <div>
      <label htmlFor="type">Select Type:</label>
      <select id="type" name="type" value="standard">
        <option value="standard">Standard</option>
        <option value="seasonal">Seasonal</option>
        <option value="weight">Weight</option>
      </select>

      <label htmlFor="weight">Weight (kg):</label>
      <input type="number" id="weight" name="weight" step="0.01" />

      <label htmlFor="totalPrice">Total Price ($):</label>
      <input type="number" id="totalPrice" name="totalPrice" step="0.01" />

      <div>
        Discounted price:
        <span id="discountedPrice">{/*discounted price expected here */}</span>
      </div>
    </div>
  );
};

document.body.innerHTML = "<div id='root'></div>";

const root = createRoot(document.getElementById("root"));
root.render(<PriceCalculator />);
```
