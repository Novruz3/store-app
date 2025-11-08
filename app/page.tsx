"use client";
import Card from "@/components/Card";
import { RootState } from "@/redux/app/store";
import { IProduct } from "@/types/IProduct";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const reduxData = useSelector((state: RootState) => state.Product.data);

  useEffect(() => {
    if (reduxData && Array.isArray(reduxData)) {
      setProducts(reduxData);
    }
  }, [reduxData]);

  return (
    <div className="w-full flex items-center pt-4 flex-col gap-8">
      <p className="text-4xl font-semibold">Latest Products</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-8">
        {products
          .slice(0, 4)
          .map(
            ({
              id,
              description,
              title,
              category,
              image,
              price,
              isLiked,
            }: IProduct) => (
              <Card
                key={id}
                id={id}
                title={title}
                description={description}
                category={category}
                image={image}
                price={price}
                isLiked={isLiked}
              />
            )
          )}
      </div>
    </div>
  );
}
