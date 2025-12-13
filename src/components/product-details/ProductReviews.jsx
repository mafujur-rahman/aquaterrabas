'use client';

import { useState } from 'react';

const ProductReviews = ({ productName }) => {
  const [rating, setRating] = useState(0);

  return (
    <section className="mt-[100px] px-[20px] md:px-[30px] lg:px-[30px] xl:max-w-7xl xl:mx-auto">
      
      {/* Tab Header */}
      <div className="border-b border-gray-200 mb-10">
        <button className="px-6 py-3 border border-b-0 border-gray-300 rounded-t-md font-medium bg-white">
          Reviews (0)
        </button>
      </div>

      {/* Title */}
      <h2 className="text-3xl font-semibold mb-6">
        Reviews
      </h2>

      {/* No Reviews */}
      <p className="text-gray-500 mb-6">
        There are no reviews yet.
      </p>

      {/* Intro */}
      <p className="text-gray-500 mb-2">
        Be the first to review <span className="italic">“{productName}”</span>
      </p>

      <p className="text-sm text-gray-400 mb-8">
        Your email address will not be published. Required fields are marked *
      </p>

      {/* Rating */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Your rating <span className="text-red-500">*</span>
        </label>

        <div className="flex gap-1 text-2xl text-pink-500">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="focus:outline-none"
            >
              {star <= rating ? '★' : '☆'}
            </button>
          ))}
        </div>
      </div>

      {/* Review */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Your review <span className="text-red-500">*</span>
        </label>

        <textarea
          rows={6}
          className="w-full border border-gray-400 px-4 py-3 focus:outline-none"
        />
      </div>

      {/* Name */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Name <span className="text-red-500">*</span>
        </label>

        <input
          type="text"
          className="w-full border border-gray-400 px-4 py-3 focus:outline-none"
        />
      </div>

      {/* Email */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Email <span className="text-red-500">*</span>
        </label>

        <input
          type="email"
          className="w-full border border-gray-400 px-4 py-3 focus:outline-none"
        />
      </div>

      {/* Save Info */}
      <div className="flex items-start gap-2 mb-8">
        <input type="checkbox" className="mt-1" />
        <p className="text-sm text-gray-500">
          Save my name, email, and website in this browser for the next time I comment.
        </p>
      </div>

      {/* Submit */}
      <button className="px-6 py-2 bg-gray-200 hover:bg-gray-300 transition font-medium rounded">
        Submit
      </button>
    </section>
  );
};

export default ProductReviews;
