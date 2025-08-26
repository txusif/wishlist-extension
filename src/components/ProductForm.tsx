import React from "react";
import { ShoppingCart } from "lucide-react";
import type { ProductData } from "../lib/types";

interface Props {
  productData: ProductData;
}

const ProductForm: React.FC<Props> = ({ productData }) => {
  return (
    <div className="w-80 bg-dark-900 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
          <ShoppingCart className="w-4 h-4 text-white" />
        </div>
        <h2 className="text-lg font-semibold">Add to Wishlist</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Product Name</label>
          <input
            type="text"
            value={productData.name}
            className="input-field"
            readOnly
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Price (₹)</label>
          <input
            type="number"
            value={productData.price}
            className="input-field"
            readOnly
          />
        </div>

        <button className="btn btn-primary w-full mt-6">Add to Wishlist</button>
      </div>
    </div>
  );
};

export default ProductForm;
