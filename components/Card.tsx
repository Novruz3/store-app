"use client";
import { AppDispatch } from "@/redux/app/store";
import { removeProduct, toggleLike } from "@/redux/features/Product";
import { IProduct } from "@/types/IProduct";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CiEdit, CiTrash } from "react-icons/ci";
import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io";
import { useDispatch } from "react-redux";

const Card = ({ title, description, price, image, isLiked, id }: IProduct) => {
  const [isClient, setIsClient] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => setIsClient(true), []);
  if (!isClient) return null;
  return (
    <>
      <div className="flex flex-col w-64 h-96 border rounded-2xl p-2 gap-2 relative">
        <img src={image} alt="" className="h-48 object-contain" />
        <Link href={`/products/${id}`} className="flex flex-col gap-2">
          <p className="h-8 text-lg font-semibold line-clamp-1">{title}</p>
          <p className="h-18 overflow-y-hidden line-clamp-3">{description}</p>
          <span className="font-bold text-xl"> {price} $</span>
        </Link>
        <span className="absolute top-2 left-2">
          {isLiked ? (
            <IoMdHeart
              className="text-2xl cursor-pointer text-red-500"
              onClick={() => dispatch(toggleLike(id))}
            />
          ) : (
            <IoMdHeartEmpty
              className="text-2xl cursor-pointer"
              onClick={() => dispatch(toggleLike(id))}
            />
          )}
        </span>
        <Link href={`/products/${id}/edit`} className="absolute top-2 right-9">
          <CiEdit className="text-2xl cursor-pointer" />
        </Link>
        <span className="absolute top-2 right-2">
          <CiTrash
            className="text-2xl cursor-pointer"
            onClick={() => dispatch(removeProduct(id))}
          />
        </span>
      </div>
    </>
  );
};

export default Card;
