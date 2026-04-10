import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryBar from '../components/CategoryBar';
import api from '../services/api';
import { Link, useParams } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import { useCart } from '../context/useCart';
import { useAuth } from '../context/useAuth';
import LoginModal from '../components/LoginModal';

const CategoryPage = () => {
    const { categoryName } = useParams();
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    
    // Filters and Sorting State
    const [filters, setFilters] = useState({
        priceRange: 500000,
        minRating: 0,
        brand: ''
    });
    const [sortOrder, setSortOrder] = useState('');
    const [brands, setBrands] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        setPage(1);
        setProducts([]);
        setFilteredProducts([]);
    }, [categoryName]);

    useEffect(() => {
        const fetchProducts = async () => {
            if (page === 1) setLoading(true);
            try {
                // Fetch products from API using category filter
                const { data } = await api.get(`/products?category=${categoryName}&page=${page}&limit=12`);
                const productsData = data.products || data;
                
                if (page === 1) {
                    setProducts(productsData);
                    // Extract unique brands for filtering
                    const uniqueBrands = [...new Set(productsData.map(p => p.brand))].filter(Boolean);
                    setBrands(uniqueBrands);
                } else {
                    setProducts(prev => [...prev, ...productsData]);
                }
                
                if (data.pages) setTotalPages(data.pages);
            } catch (error) {
                console.error("Error fetching category products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [categoryName, page]);

    useEffect(() => {
        let result = [...products];

        // Apply filters
        result = result.filter(p => p.price <= filters.priceRange);
        result = result.filter(p => p.rating >= filters.minRating);
        if (filters.brand) {
            result = result.filter(p => p.brand === filters.brand);
        }

        // Apply sorting
        if (sortOrder === 'price-low-high') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'price-high-low') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortOrder === 'rating-high-low') {
            result.sort((a, b) => b.rating - a.rating);
        }

        setFilteredProducts(result);
    }, [filters, products, sortOrder]);

    const handleAddToCart = (product) => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        addToCart(product);
    };

    return (
        <div className="fade-in">
            <Navbar />
            <CategoryBar />

            <div className="container" style={{ paddingBottom: '24px', display: 'flex', gap: '20px' }}>
                
                {/* Sidebar Sidebar area */}
                <aside style={{ width: '250px', background: 'white', padding: '16px', borderRadius: '4px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', height: 'fit-content', position: 'sticky', top: '90px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Filters</h3>
                    
                    {/* Price Filter */}
                    <div className="mb-4">
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Max Price: ₹{filters.priceRange.toLocaleString('en-IN')}</label>
                        <input 
                            type="range" 
                            min="100" max="100000" step="500"
                            value={filters.priceRange} 
                            onChange={(e) => setFilters({...filters, priceRange: Number(e.target.value)})}
                            style={{ width: '100%' }}
                        />
                    </div>

                    {/* Rating Filter */}
                    <div className="mb-4">
                        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Minimum Rating</label>
                        <select 
                            value={filters.minRating}
                            onChange={(e) => setFilters({...filters, minRating: Number(e.target.value)})}
                            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
                        >
                            <option value="0">All Ratings</option>
                            <option value="4">4 Stars & Above</option>
                            <option value="3">3 Stars & Above</option>
                            <option value="2">2 Stars & Above</option>
                        </select>
                    </div>

                    {/* Brand Filter */}
                    {brands.length > 0 && (
                        <div className="mb-4">
                            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>Brand</label>
                            <select 
                                value={filters.brand}
                                onChange={(e) => setFilters({...filters, brand: e.target.value})}
                                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }}
                            >
                                <option value="">All Brands</option>
                                {brands.map((brand, idx) => (
                                    <option key={idx} value={brand}>{brand}</option>
                                ))}
                            </select>
                        </div>
                    )}
                </aside>

                <main style={{ flex: 1 }}>
                    <div className="bg-white" style={{ padding: '24px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', minHeight: '600px' }}>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
                            <h1 style={{ fontSize: '20px', fontWeight: 'bold', textTransform: 'capitalize' }}>{categoryName} Products</h1>
                            
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ fontSize: '14px', color: '#666' }}>Sort By:</span>
                                <select 
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                    style={{ padding: '6px 12px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', outline: 'none' }}
                                >
                                    <option value="">Relevance</option>
                                    <option value="price-low-high">Price: Low to High</option>
                                    <option value="price-high-low">Price: High to Low</option>
                                    <option value="rating-high-low">Highest Rated</option>
                                </select>
                            </div>
                        </div>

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

                                                <div className="flex items-center gap-1 mt-1">
                                                    <div className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                                                        {product.rating} <FaStar className="text-[8px]" />
                                                    </div>
                                                    <span className="text-[10px] text-gray-400 font-medium">{product.numReviews} Reviews</span>
                                                </div>
                                                
                                                <button 
                                                    onClick={() => handleAddToCart(product)}
                                                    style={{ marginTop: '8px', width: '100%', background: 'var(--primary)', color: 'white', padding: '6px 0', borderRadius: '4px', border: 'none', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}
                                                >
                                                    Add to Cart
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                
                                {page < totalPages && (
                                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}>
                                        <button 
                                            onClick={() => setPage(prev => prev + 1)}
                                            style={{ background: '#2874f0', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
                                        >
                                            {loading ? 'Loading...' : 'Load More Products'}
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {!loading && filteredProducts.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '60px 0' }}>
                                <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/error-no-search-results_2353c5.png" alt="No products" style={{ width: '200px' }} />
                                <h3 style={{ marginTop: '20px' }}>No products found in this category matching your filters</h3>
                                <button
                                    onClick={() => setFilters({ priceRange: 500000, minRating: 0, brand: '' })}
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

export default CategoryPage;
