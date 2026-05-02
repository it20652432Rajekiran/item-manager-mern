import { useState } from "react";

function ItemForm({ onSubmit, initialData }) {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [price, setPrice] = useState(initialData?.price || "");
  const [serialNumber, setSerialNumber] = useState(initialData?.serialNumber || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      name,
      description,
      price,
      serialNumber,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <input
        type="text"
        placeholder="Item Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Serial Number"
        value={serialNumber}
        onChange={(e) => setSerialNumber(e.target.value)}
        required
      />

      <button type="submit">Save Item</button>
    </form>
  );
}

export default ItemForm;