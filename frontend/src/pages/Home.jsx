import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/useCart';
import api from '../services/api';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { useAuth } from '../context/useAuth';
import LoginModal from '../components/LoginModal';
import BannerCarousel from '../components/BannerCarousel';

import CategoryBar from '../components/CategoryBar';

const Home = () => {
    const { addToCart } = useCart();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [filters, setFilters] = useState({
        category: '',
        priceRange: 500000,
        minRating: 0
    });

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const navigate = useNavigate();
    const location = useLocation();
    const searchQuery = new URLSearchParams(location.search).get('search') || '';

    useEffect(() => {
        const fetchProducts = async () => {
            if (page === 1) setLoading(true);
            try {
                const { data } = await api.get(`/products?keyword=${searchQuery}&page=${page}&limit=12`);
                const productsData = data.products || data; // Safeguard if it's already an array
                
                if (page === 1) {
                    setProducts(productsData);
                } else {
                    setProducts(prev => [...prev, ...productsData]);
                }
                
                if (data.pages) setTotalPages(data.pages);
            } catch (error) {
                console.error("Error fetching products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [searchQuery, page]);

    useEffect(() => {
        let result = products;

        if (filters.category) {
            result = result.filter(p => p.category === filters.category);
        }

        result = result.filter(p => p.price <= filters.priceRange);
        result = result.filter(p => p.rating >= filters.minRating);

        setFilteredProducts(result);
    }, [filters, products]);

    const handleAddToCart = (product) => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        addToCart(product);
    };

    const handleBuyNow = async (product) => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        await addToCart(product);
        navigate('/cart');
    };

    return (
        <div className="fade-in">
            <Navbar />

            { }
            <CategoryBar />


            <div className="container" style={{ marginBottom: '24px' }}>
                <BannerCarousel />
            </div>

            <div className="container" style={{ paddingBottom: '24px' }}>

                { }
                <main style={{ flex: 1 }}>
                    <div className="bg-white" style={{ padding: '24px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '600px' }}>

                        {loading && page === 1 ? (
                            <div className="loader"></div>
                        ) : (
                            <>
                                <div className="product-grid">
                                    {filteredProducts.map((product) => (
                                        <div key={product._id} className="product-card group relative overflow-hidden transition-all hover:ring-1 hover:ring-primary/20">
                                            <Link to={`/product/${product._id}`} className="product-image-wrapper relative block aspect-[4/5] bg-gray-50 overflow-hidden">
                                                <img src={product.images[0]} alt={product.name} className="product-image w-full h-full object-contain transition-transform duration-500 group-hover:scale-110" />
                                                {product.rating > 4.5 && (
                                                    <div className="absolute top-2 left-2 bg-yellow-400 text-black text-[10px] font-bold px-2 py-0.5 rounded-sm shadow-sm scale-90 origin-left uppercase">
                                                        Trending
                                                    </div>
                                                )}
                                            </Link>

                                            <div className="product-info flex flex-col p-3 gap-1">
                                                <Link to={`/product/${product._id}`} className="product-title text-sm text-gray-500 font-medium line-clamp-1 group-hover:text-primary transition-colors">
                                                    {product.name}
                                                </Link>

                                                <div className="flex items-center gap-2 mt-1">
                                                    <div className="text-xl font-bold text-gray-900 leading-none">
                                                        ₹{product.price.toLocaleString('en-IN')}
                                                    </div>
                                                    <span className="text-xs text-gray-400 line-through">₹{(product.price * 1.3).toLocaleString('en-IN')}</span>
                                                    <span className="text-[10px] font-bold text-green-600">30% off</span>
                                                </div>

                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="bg-gray-100 text-gray-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase">Lowest Price</span>
                                                    <span className="text-[10px] text-gray-400 font-medium">Free Delivery</span>
                                                </div>

                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                                                        {product.rating} <FaStar className="text-[8px]" />
                                                    </div>
                                                    <span className="text-[10px] text-gray-400 font-medium">{product.numReviews} Reviews</span>
                                                    {product.countInStock > 0 && <span className="ml-auto text-[10px] font-bold text-blue-600">M-Trusted</span>}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                
                                {page < totalPages && (
                                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                                        <button 
                                            onClick={() => setPage(prev => prev + 1)}
                                            style={{ background: '#2874f0', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '4px', fontWeight: 'bold' }}
                                        >
                                            {loading ? 'Loading...' : 'Load More'}
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {!loading && filteredProducts.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '60px 0' }}>
                                <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/error-no-search-results_2353c5.png" alt="No products" style={{ width: '200px' }} />
                                <h3 style={{ marginTop: '20px' }}>No products found matching your filters</h3>
                                <button
                                    onClick={() => setFilters({ category: '', priceRange: 500000, minRating: 0 })}
                                    style={{ marginTop: '16px', color: 'var(--primary)', fontWeight: '700', background: 'none', border: 'none', cursor: 'pointer' }}
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            <Footer />
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
            />
        </div>
    );
};

export default Home;
