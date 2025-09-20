import React from "react";
import Button from "./ui/Button";

type Props = {
  imageUrl: string;
  title: string;
  description: string;
  price: number;
  onAddToCart: () => void;
};

const ProductCard: React.FC<Props> = ({
  imageUrl,
  title,
  description,
  price,
  onAddToCart,
}) => {
  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
      {/* รูปสินค้า */}
      <img
        src={imageUrl}
        alt={title}
        className="h-56 w-full object-cover"
      />

      {/* เนื้อหา */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-base font-extrabold text-gray-800 mb-1">{title}</h3>
        <p className="text-sm leading-5 text-gray-600 line-clamp-3 flex-1">
          {description}
        </p>

        {/* ราคา */}
        <p className="text-[#2563eb] font-bold mt-3">${price.toFixed(2)}</p>

        {/* ปุ่ม */}
        <div className="mt-3">
            
          <Button onClick={onAddToCart}>Add to Cart</Button>
        </div>
        

      </div>
    </article>
  );
};

export default ProductCard;
