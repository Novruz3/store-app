"use client";
import { categories } from "@/assets/categories";
import { AppDispatch, RootState } from "@/redux/app/store";
import { editProduct } from "@/redux/features/Product";
import { IProduct } from "@/types/IProduct";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const EditProduct = () => {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSelector((state: RootState) => state.Product);
  const [product, setProduct] = useState<IProduct | null>(null);

  useEffect(() => {
    if (id && data?.length) {
      const found = data.find((item) => item.id == id);
      if (found) setProduct(found);
    }
  }, [id, data]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setProduct((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (product) {
      dispatch(editProduct(product));
      alert("Success");
      router.push("/products");
    }
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-lg">
        Loading product...
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center items-center py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border rounded-2xl shadow-md p-6 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-semibold text-center mb-2">
          Edit Product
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
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
