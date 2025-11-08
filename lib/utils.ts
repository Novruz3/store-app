import { IProduct } from "@/types/IProduct";

export const loadFromLocalStorage = () => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("products");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveToLocalStorage = (state: IProduct[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem("products", JSON.stringify(state));
};
