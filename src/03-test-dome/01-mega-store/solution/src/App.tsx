import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    type: "standard",
    weight: 0,
    totalPrice: 0
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  }

  function calculateDiscount() {
    let discountRate = 1;
    const { type, weight, totalPrice } = form;

    if (type === "standard") {
      discountRate = 0.06;
    } else if (type === "seasonal") {
      discountRate = 0.12;
    } else if (type === "weight") {
      discountRate = weight > 10 ? 0.18 : 0.06;
    }

    return totalPrice - totalPrice * discountRate;
  }

  return (
    <div>
      <label htmlFor="type">Select Type:</label>
      <select id="type" name="type" value={form.type} onChange={handleChange}>
        <option value="standard">Standard</option>
        <option value="seasonal">Seasonal</option>
        <option value="weight">Weight</option>
      </select>

      <label htmlFor="weight">Weight (kg):</label>
      <input
        type="number"
        id="weight"
        name="weight"
        step="0.01"
        value={form.weight}
        onChange={handleChange}
      />

      <label htmlFor="totalPrice">Total Price ($):</label>
      <input
        type="number"
        id="totalPrice"
        name="totalPrice"
        step="0.01"
        value={form.totalPrice}
        onChange={handleChange}
      />

      <div>
        Discounted price:
        <span id="discountedPrice">{calculateDiscount()}</span>
      </div>
    </div>
  );
}

export default App;
