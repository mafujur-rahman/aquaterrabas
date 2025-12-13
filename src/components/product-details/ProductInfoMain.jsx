'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import ProductReviews from './ProductReviews';

const ProductInfoMain = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);

    useEffect(() => {
        fetch('/data/products.json')
            .then(res => res.json())
            .then(data => {
                let currentProduct = null;
                let currentCategory = null;

                // Find product + category
                Object.entries(data).forEach(([category, items]) => {
                    const match = items.find(
                        item => String(item.id) === String(id)
                    );
                    if (match) {
                        currentProduct = { ...match, category };
                        currentCategory = category;
                    }
                });

                if (currentProduct) {
                    setProduct(currentProduct);

                    // Related products (same category, exclude current)
                    const related = data[currentCategory]
                        .filter(item => String(item.id) !== String(id))
                        .slice(0, 3); // show max 3

                    setRelatedProducts(related);
                }
            });
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <p className="text-gray-400">Loading product...</p>
            </div>
        );
    }

    return (
        <>
            {/* ================= PRODUCT DETAILS ================= */}
            <section className="mt-[100px] px-[20px] md:px-[30px] lg:px-[30px] xl:max-w-7xl xl:mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image */}
                    <div className="relative w-full h-[420px] bg-white flex items-center justify-center">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-contain"
                        />
                    </div>

                    {/* Info */}
                    <div className="space-y-6">
                        <h1 className="text-3xl font-semibold text-gray-900">
                            {product.name}
                        </h1>

                        <p className="text-2xl font-medium text-[#49b94e]">
                            {product.price}
                        </p>

                        <div className="flex items-center gap-4">
                            <input
                                type="number"
                                min="1"
                                defaultValue="1"
                                className="w-16 h-11 border border-gray-300 text-center rounded-md"
                            />

                            <button className="px-6 h-11 bg-pink-600 text-white rounded-md hover:bg-pink-700 transition">
                                Add to cart
                            </button>
                        </div>

                        <p className="text-sm text-gray-500">
                            Category:{' '}
                            <span className="text-pink-500">
                                {product.category}
                            </span>
                        </p>
                    </div>
                </div>
            </section>

            {/* ================= RELATED REVIEWS ================= */}
            <ProductReviews />


            {/* ================= RELATED PRODUCTS ================= */}
            {relatedProducts.length > 0 && (
                <section className="my-[100px] px-[20px] md:px-[30px] lg:px-[30px] xl:max-w-7xl xl:mx-auto">
                    <h2 className="text-3xl font-semibold mb-12 ">
                        Related products
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                        {relatedProducts.map(item => (
                            <div key={item.id} className=" space-y-4">

                                {/* Image */}
                                <div className="relative w-full h-48 flex justify-center">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                {/* Name */}
                                <h3 className="font-semibold text-gray-900">
                                    {item.name}
                                </h3>

                                {/* Rating */}
                                <div className="text-gray-300 text-sm">
                                    ★★★★★
                                </div>

                                {/* Price */}
                                <p className="text-[#49b94e] font-medium">
                                    {item.price}
                                </p>

                                {/* Button */}
                                <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition">
                                    Add to cart
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
};

export default ProductInfoMain;
