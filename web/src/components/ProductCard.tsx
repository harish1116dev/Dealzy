"use client";

import { ShoppingCart, Plus, Minus, Info } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "@/lib/store";

interface Product {
  id: string;
  shop_id: string;
  category_type: string;
  name: string;
  description?: string;
  price: number;
  discount_price?: number;
  images: string[];
  thumbnail_url?: string;
  attributes: Record<string, any>;
  stock_status: string;
}

export function ProductCard({ product }: { product: Product }) {
  const [showOptions, setShowOptions] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  // Dynamic Rendering logic for JSONB Attributes
  const renderAttributes = () => {
    const attr = product.attributes;
    if (!attr) return null;

    if (product.category_type === "clothing") {
      return (
        <div className="flex gap-2 text-xs">
          {attr.sizes && <span className="bg-white/10 px-2 py-1 rounded">Sizes: {attr.sizes.join(", ")}</span>}
          {attr.colours && <span className="bg-white/10 px-2 py-1 rounded">Colours: {attr.colours.join(", ")}</span>}
        </div>
      );
    }
    
    if (product.category_type === "food") {
      return (
        <div className="flex items-center gap-2 text-xs">
          {attr.veg !== undefined && (
            <span className={`w-3 h-3 border ${attr.veg ? 'border-green-500' : 'border-red-500'} flex items-center justify-center p-0.5`}>
              <span className={`w-1.5 h-1.5 rounded-full ${attr.veg ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
          )}
          {attr.spice_level && <span className="text-orange-400 capitalize">{attr.spice_level} spice</span>}
        </div>
      );
    }

    if (product.category_type === "pharmacy") {
      return (
        <div className="flex gap-2 text-xs">
           {attr.prescription && <span className="bg-red-500/20 text-red-400 px-2 py-1 rounded">Rx Required</span>}
           {attr.dosage && <span className="text-white/60">{attr.dosage}</span>}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="group bg-white/[0.02] border border-white/5 p-4 rounded-3xl hover:border-white/20 transition-all flex flex-col justify-between h-full">
      
      <div className="relative w-full aspect-square bg-[#111] rounded-2xl overflow-hidden mb-4 border border-white/5">
         {product.discount_price && (
            <div className="absolute top-3 left-3 bg-[#FF3E00] text-white text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full z-10">
               Sale
            </div>
         )}
         {product.thumbnail_url ? (
           <img src={product.thumbnail_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
         ) : (
           <div className="w-full h-full flex items-center justify-center text-white/10">No Image</div>
         )}
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-start gap-2">
           <h3 className="font-bold text-white leading-tight">{product.name}</h3>
           {product.stock_status === 'out_of_stock' && (
             <span className="text-[10px] bg-red-500/20 text-red-500 px-2 py-1 rounded">Out</span>
           )}
        </div>
        
        {product.description && <p className="text-sm text-white/50 line-clamp-2">{product.description}</p>}
        
        {/* JSONB Dynamic Renderer */}
        <div className="mt-1">
          {renderAttributes()}
        </div>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            {product.discount_price ? (
              <>
                <span className="text-xl font-black text-[#00D4FF]">₹{product.discount_price}</span>
                <span className="text-xs text-white/40 line-through">₹{product.price}</span>
              </>
            ) : (
               <span className="text-xl font-black text-white">₹{product.price}</span>
            )}
          </div>
          
          <button 
            disabled={product.stock_status === 'out_of_stock'}
            onClick={() => addItem({ productId: product.id, shopId: product.shop_id, name: product.name, price: product.discount_price || product.price })}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              product.stock_status === 'out_of_stock' ? 'bg-white/5 text-white/20' : 'bg-white text-black hover:bg-[#FF3E00] hover:text-white'
            }`}
          >
             <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
