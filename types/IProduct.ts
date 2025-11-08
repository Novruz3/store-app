export interface IProduct {
  id: number | string;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  isLiked: boolean;
}
