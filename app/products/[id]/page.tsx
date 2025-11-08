"use client";
import { AppDispatch, RootState } from "@/redux/app/store";
import { toggleLike } from "@/redux/features/Product";
import { IProduct } from "@/types/IProduct";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { IoIosArrowRoundBack, IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const { data } = useSelector((state: RootState) => state.Product);
  const [product, setProduct] = useState<IProduct | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (id && data?.length) {
      const found = data.find((item) => item.id == id);
      if (found) setProduct(found);
    }
  }, [id, data]);

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-[50vh] text-lg">
        Loading product...
      </div>
    );
  }
  return (
    <div className="flex flex-col justify-center p-8 gap-4">
      <IoIosArrowRoundBack
        className="text-5xl mx-4 cursor-pointer"
        onClick={() => router.back()}
      />
      <div className="grid gap-4 sm:gap-8 md:gap-16 md:grid-cols-2 grid-cols-1">
        <img src={product?.image} alt="" className="col-span-1" />
        <div className="flex flex-col gap-8 col-span-1 pt-8">
          <p className="font-bold text-4xl">{product?.title}</p>
          <span className="flex justify-between">
            <span className="font-semibold text-lg">
              Category: <span>{product?.category}</span>
            </span>
            {product.isLiked ? (
              <IoMdHeart
                className="text-2xl cursor-pointer text-red-500"
                onClick={() => dispatch(toggleLike(product.id))}
              />
            ) : (
              <IoMdHeartEmpty
                className="text-2xl cursor-pointer"
                onClick={() => dispatch(toggleLike(product.id))}
              />
            )}
          </span>
          <p className="">{product?.description}</p>
          <span className="font-semibold text-xl">
            Price : <span>{product?.price}</span> $
          </span>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
