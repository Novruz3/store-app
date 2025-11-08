"use client";
import { categories } from "@/assets/categories";
import { AppDispatch } from "@/redux/app/store";
import { addProduct } from "@/redux/features/Product";
import { IProduct } from "@/types/IProduct";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

const CreateProduct = () => {
  const [product, setProduct] = useState<IProduct>({
    title: "",
    description: "",
    price: 0,
    image: "",
    category: "",
    id: uuidv4(),
    isLiked: false,
  });
  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    dispatch(addProduct(product));
    alert("Success");
    setProduct({
      title: "",
      description: "",
      price: 0,
      image: "",
      category: "",
      id: uuidv4(),
      isLiked: false,
    });
  };

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border rounded-2xl shadow-md p-6 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-2">
          Create New Product
        </h2>
        <input
          type="text"
          name="title"
          value={product.title}
          onChange={handleChange}
          placeholder="Product title"
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition"
          required
        />
        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition"
          required
        >
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>
        <textarea
          name="description"
          value={product.description}
          onChange={handleChange}
          placeholder="Product description"
          rows={4}
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition resize-none"
          required
        />
        <input
          type="float"
          name="price"
          value={product.price}
          onChange={handleChange}
          placeholder="Price (USD)"
          min="0"
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition"
          required
        />
        <input
          type="url"
          name="image"
          value={product.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-black transition"
          required
        />
        <button
          type="submit"
          className="mt-2 bg-black text-white py-2 rounded-lg hover:opacity-90 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
