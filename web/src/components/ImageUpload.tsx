"use client";

import { CldUploadWidget, type CloudinaryUploadWidgetResults } from 'next-cloudinary';
import { UploadCloud, Image as ImageIcon, X } from 'lucide-react';
import { useState } from 'react';

interface ImageUploadProps {
  onUpload: (url: string) => void;
  defaultImages?: string[];
  maxFiles?: number;
}

export function ImageUpload({ onUpload, defaultImages = [], maxFiles = 1 }: ImageUploadProps) {
  const [images, setImages] = useState<string[]>(defaultImages);

  const handleUpload = (result: CloudinaryUploadWidgetResults) => {
    if (result.info && typeof result.info === 'object' && 'secure_url' in result.info) {
      const url = result.info.secure_url;
      setImages((prev) => [...prev, url]);
      onUpload(url);
    }
  };

  const removeImage = (urlToRemove: string) => {
    setImages(images.filter((url) => url !== urlToRemove));
  };

  return (
    <div className="space-y-4">
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {images.map((url) => (
            <div key={url} className="relative aspect-square rounded-xl overflow-hidden group">
              <img src={url} alt="Uploaded" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {images.length < maxFiles && (
        <CldUploadWidget
          uploadPreset="dealzy_unsigned" // Note: Require setting up an unsigned upload preset named dealzy_unsigned in Cloudinary
          onSuccess={handleUpload}
          options={{ maxFiles: maxFiles - images.length, clientAllowedFormats: ['image'], maxFileSize: 2000000 }} // 2MB max
        >
          {({ open }) => (
            <div
              onClick={() => open()}
              className="border-2 border-dashed border-white/20 hover:border-[#FF3E00] hover:bg-[#FF3E00]/5 cursor-pointer rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#FF3E00]/10 transition-transform">
                <UploadCloud className="w-6 h-6 text-white/50 group-hover:text-[#FF3E00] transition-colors" />
              </div>
              <p className="text-white/80 font-medium mb-1">Click to upload image</p>
              <p className="text-white/40 text-sm">JPG, PNG, WEBP (Max 2MB)</p>
            </div>
          )}
        </CldUploadWidget>
      )}
    </div>
  );
}
