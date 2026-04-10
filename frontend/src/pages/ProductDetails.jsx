import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaShoppingCart, FaBolt, FaStar, FaChevronRight, FaHeart, FaRegHeart, FaTruck, FaShieldAlt, FaUndo, FaShareAlt } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/api';
import { useCart } from '../context/useCart';
import { useAuth } from '../context/useAuth';
import LoginModal from '../components/LoginModal';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [pincode, setPincode] = useState('');
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [recentlyViewed, setRecentlyViewed] = useState([]);
    const { addToCart } = useCart();
    const { user } = useAuth();
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const { data } = await api.get(`/products/${id}`);
                setProduct(data);
                if (data.images && data.images.length > 0) {
                    setActiveImage(data.images[0]);
                }

                // Smart Recommendations
                const { data: related } = await api.get(`/products/similar/${id}`);
                setRelatedProducts(related);

                // Track Recently Viewed
                const viewed = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
                if (!viewed.find(p => p._id === data._id)) {
                    const newViewed = [data, ...viewed].slice(0, 10);
                    localStorage.setItem('recentlyViewed', JSON.stringify(newViewed));
                    setRecentlyViewed(newViewed.filter(p => p._id !== id));
                } else {
                    setRecentlyViewed(viewed.filter(p => p._id !== id));
                }
            } catch (error) {
                console.error("Error fetching product", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id]);

    const handleAddToCart = () => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        addToCart(product);
    };

    const handleBuyNow = async () => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        await addToCart(product);
        navigate('/cart');
    };

    const toggleWishlist = () => {
        if (!user) {
            setIsLoginModalOpen(true);
            return;
        }
        setIsWishlisted(!isWishlisted);
    };

    if (loading) return (
        <div className="fade-in">
            <Navbar />
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="loader"></div>
            </div>
        </div>
    );

    if (!product) return (
        <div className="fade-in">
            <Navbar />
            <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                <h1 className="text-2xl font-bold">Product not found</h1>
                <Link to="/" className="text-primary mt-4 inline-block hover:underline">Return to home</Link>
            </div>
        </div>
    );

    return (
        <div className="fade-in bg-gray-50 min-h-screen pb-12">
            <Navbar />

            <div className="container px-4 md:px-0" style={{ padding: '12px 0' }}>
                {/* Breadcrumbs */}
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                    <FaChevronRight className="text-[10px] opacity-60 flex-shrink-0" />
                    <span className="hover:text-primary cursor-pointer">{product.category}</span>
                    <FaChevronRight className="text-[10px] opacity-60 flex-shrink-0" />
                    <span className="text-gray-800 font-medium truncate">{product.name}</span>
                </div>

                <div className="flex flex-col lg:flex-row gap-6 bg-white p-4 lg:p-6 shadow-sm rounded-sm">
                    {/* Left Column: Images and Actions - Smaller Width */}
                    <div className="lg:w-[35%] flex flex-col gap-4">
                        <div className="flex flex-col-reverse md:flex-row gap-4">
                            <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-[400px] scrollbar-hide py-1">
                                {product.images?.map((img, idx) => (
                                    <div
                                        key={idx}
                                        className={`w-12 h-12 border rounded-sm p-1 cursor-pointer flex-shrink-0 transition-all ${activeImage === img ? 'border-[#9c27b0] border-2 shadow-sm' : 'border-gray-200 hover:border-[#9c27b0]'}`}
                                        onMouseEnter={() => setActiveImage(img)}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-contain" />
                                    </div>
                                ))}
                            </div>
                            <div className="flex-1 border border-gray-100 rounded-sm p-4 flex items-center justify-center bg-white min-h-[300px] lg:min-h-[400px] relative overflow-hidden group">
                                <img src={activeImage} alt={product.name} className="max-w-full max-h-full object-contain group-hover:scale-125 transition-transform duration-700 cursor-crosshair" />
                                <button
                                    onClick={toggleWishlist}
                                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center z-10 hover:scale-110 transition-transform"
                                >
                                    {isWishlisted ? <FaHeart className="text-red-500 text-lg" /> : <FaRegHeart className="text-gray-400 text-lg" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-row gap-3 mt-4">
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 border-2 border-[#9c27b0] text-[#9c27b0] hover:bg-[#fdf2ff] py-3.5 rounded-lg flex items-center justify-center gap-2 font-bold text-base transition-all active:scale-[0.98]"
                            >
                                <FaShoppingCart className="text-lg" /> Add to Cart
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="flex-1 bg-[#9c27b0] hover:bg-[#7b1fa2] text-white py-3.5 rounded-lg flex items-center justify-center gap-2 font-bold text-base shadow-md transition-all active:scale-[0.98]"
                            >
                                <FaBolt className="text-lg" /> Buy Now
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Product Info */}
                    <div className="lg:w-[65%] flex flex-col gap-4 px-0 lg:px-6">
                        <div className="flex flex-col gap-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-gray-400 font-bold text-sm tracking-wide uppercase mb-1">{product.brand || 'Premium Brand'}</h2>
                                    <h1 className="text-xl lg:text-2xl text-gray-500 font-medium leading-tight">{product.name}</h1>
                                </div>
                                <div className="flex gap-2">
                                   <button className="p-2 text-gray-400 hover:text-primary transition-colors bg-white rounded-full shadow-sm border border-gray-100">
                                       <FaShareAlt className="text-lg" />
                                   </button>
                                   <button 
                                        onClick={toggleWishlist}
                                        className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full shadow-sm border border-gray-100"
                                    >
                                       {isWishlisted ? <FaHeart className="text-red-500 text-lg" /> : <FaRegHeart className="text-lg" />}
                                   </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 mt-1">
                                <div className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 shadow-sm">
                                    {product.rating} <FaStar className="text-[10px]" />
                                </div>
                                <span className="text-gray-400 text-sm font-medium">{product.numReviews.toLocaleString()} Ratings & {Math.floor(product.numReviews * 0.8).toLocaleString()} Reviews</span>
                                <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/fa_62673a.png" alt="assured" className="h-4 ml-2" />
                            </div>
                        </div>

                        <div className="flex flex-col mt-2">
                            <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                                {product.discountPercentage > 0 && (
                                    <>
                                        <span className="text-base text-gray-400 line-through font-medium">₹{Math.round(product.price / (1 - product.discountPercentage / 100)).toLocaleString('en-IN')}</span>
                                        <span className="text-[#038d63] font-bold text-base px-2 py-0.5 bg-[#eefcf2] rounded">{product.discountPercentage}% off</span>
                                    </>
                                )}
                                <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-1 rounded-full font-bold">1st Order Discount</span>
                            </div>
                        </div>

                        {/* Delivery Check */}
                        <div className="mt-4 border-y border-gray-100 py-6">
                            <div className="flex items-center gap-3 mb-4">
                                <FaTruck className="text-gray-400" />
                                <h4 className="text-sm font-bold text-gray-500 uppercase">Check Delivery</h4>
                            </div>
                            <div className="flex gap-2 max-w-[300px] relative">
                                <input
                                    type="text"
                                    placeholder="Enter Delivery Pincode"
                                    className="flex-1 border-b-2 border-gray-200 py-1 outline-none focus:border-primary transition-colors text-sm font-medium"
                                    value={pincode}
                                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                />
                                <button className="text-primary font-bold text-sm uppercase px-2 hover:bg-blue-50 transition-colors py-1 rounded">Check</button>
                            </div>
                            {pincode.length === 6 ? (
                                <div className="flex flex-col gap-2 mt-4 text-[13px] text-gray-800">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold">Delivery by</span>
                                        <span className="text-gray-900 border-b border-dotted border-gray-400">{new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', weekday: 'long' })}</span>
                                        <span className="text-green-600 font-bold">| Free</span>
                                    </div>
                                    <p className="text-[11px] text-gray-400">If ordered within next <span className="text-gray-900 font-medium">02h 45m 12s</span></p>
                                </div>
                            ) : (
                                <p className="text-[11px] text-gray-400 mt-2 italic font-medium">Please enter your pincode to check delivery time & availability</p>
                            )}
                        </div>

                        {/* Sizes */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div className="mt-4">
                                <h4 className="text-sm font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">Select Size</h4>
                                <div className="flex flex-wrap gap-4">
                                    {product.sizes.map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-14 h-14 border-2 rounded-full font-bold text-sm flex items-center justify-center transition-all ${selectedSize === size ? 'border-[#9c27b0] text-[#9c27b0] bg-[#fdf2ff] shadow-sm' : 'border-gray-200 hover:border-[#9c27b0] text-gray-600 bg-white'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Colors */}
                        {product.colors && product.colors.length > 0 && (
                            <div className="mt-4">
                                <h4 className="text-sm font-bold text-gray-500 uppercase mb-3">Select Color</h4>
                                <div className="flex flex-wrap gap-3">
                                    {product.colors.map(color => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            style={{ backgroundColor: color.toLowerCase() }}
                                            className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color ? 'border-[#9c27b0] scale-125 ring-2 ring-white shadow-md' : 'border-gray-100 shadow-sm hover:scale-110'}`}
                                            title={color}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Offers */}
                        <div className="mt-6">
                            <h4 className="text-base font-bold text-gray-800 mb-4">Available offers</h4>
                            <div className="flex flex-col gap-3">
                                {[
                                    { title: 'Bank Offer', desc: '10% instant discount on ICICI Bank Cards, up to ₹1,500 on orders of ₹5,000 and above' },
                                    { title: 'Special Price', desc: `Get extra ${product.discountPercentage || 30}% off (price inclusive of cashback/coupon)` },
                                    { title: 'Freebie', desc: 'Free Spotify Premium for 6 months subscription' }
                                ].map((offer, idx) => (
                                    <div key={idx} className="flex items-start gap-3 p-0.5 group">
                                        <img src="https://rukminim1.flixcart.com/www/36/36/promos/06/09/2016/c22c02f0-2252-4247-8321-df62887e59bc.png" className="w-4 h-4 mt-0.5 flex-shrink-0" alt="" />
                                        <div className="text-sm text-gray-800 leading-tight">
                                            <span className="font-bold">{offer.title}</span> {offer.desc} <span className="text-primary font-bold cursor-pointer hover:underline">T&C</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Specifications Card - Meesho Style */}
                        <div className="mt-8 border border-gray-100 rounded-lg p-6 bg-white shadow-sm">
                            <h4 className="text-xl font-bold text-gray-900 mb-6">Product Details</h4>
                            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                                <div>
                                    <span className="block text-sm text-gray-400 mb-1">Material</span>
                                    <span className="block text-sm text-gray-800 font-medium">Premium Cotton Blend</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-gray-400 mb-1">Color</span>
                                    <span className="block text-sm text-gray-800 font-medium">{product.colors?.[0] || 'Multi-color'}</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-gray-400 mb-1">Net Quantity (N)</span>
                                    <span className="block text-sm text-gray-800 font-medium">1</span>
                                </div>
                                <div>
                                    <span className="block text-sm text-gray-400 mb-1">Brand</span>
                                    <span className="block text-sm text-gray-800 font-medium">{product.brand || 'Elite'}</span>
                                </div>
                            </div>
                            <div className="mt-6 pt-6 border-t border-gray-50">
                                <span className="block text-sm text-gray-400 mb-2">Sold By</span>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-[#fdf2ff] text-[#9c27b0] rounded-full flex items-center justify-center font-bold text-base border border-[#f3e5f5]">
                                            {product.brand?.charAt(0) || 'S'}
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-gray-800 text-base">{product.brand || 'Super Seller'}</h5>
                                            <div className="flex items-center gap-2">
                                                <div className="bg-[#038d63] text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                                    4.2 <FaStar className="text-[7px]" />
                                                </div>
                                                <span className="text-xs text-gray-400 font-medium">321 Ratings</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="text-[#9c27b0] border border-[#9c27b0] px-4 py-1.5 rounded font-bold text-sm hover:bg-[#fdf2ff]">View Shop</button>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mt-8 border-t border-gray-100 pt-8">
                            <h4 className="text-xl font-bold text-gray-900 mb-4">Product Description</h4>
                            <p className="text-[14px] leading-relaxed text-gray-600 whitespace-pre-line bg-gray-50/50 p-4 rounded-lg border border-gray-100 italic">
                                "{product.description}"
                            </p>
                        </div>

                        {/* Highlights */}
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                                <FaShieldAlt className="text-blue-500" />
                                <div className="text-xs">
                                    <span className="block font-bold">Authentic</span>
                                    <span className="text-gray-500">100% Original</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded">
                                <FaUndo className="text-blue-500" />
                                <div className="text-xs">
                                    <span className="block font-bold">7 Days Return</span>
                                    <span className="text-gray-500">No questions asked</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Ratings & Reviews Section - Meesho Style */}
                <div className="mt-8 bg-white p-6 shadow-sm rounded-lg border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Product Ratings & Reviews</h2>
                    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_2.5fr] gap-12">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="text-5xl font-bold text-[#038d63] flex items-baseline gap-1">
                                    {product.rating} <span className="text-2xl">★</span>
                                </div>
                                <div className="text-sm text-gray-400 font-medium">
                                    <div className="text-gray-800 font-bold text-lg">{product.numReviews.toLocaleString()} Ratings,</div>
                                    <div>{Math.floor(product.numReviews * 0.8).toLocaleString()} Reviews</div>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                {[5, 4, 3, 2, 1].map((star) => (
                                    <div key={star} className="flex items-center gap-3">
                                        <span className="text-xs font-bold text-gray-500 w-4">{star} ★</span>
                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${star >= 4 ? 'bg-[#038d63]' : star === 3 ? 'bg-yellow-400' : 'bg-red-500'}`} 
                                                style={{ width: `${star === 5 ? 70 : star === 4 ? 15 : 5}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-[10px] text-gray-400 w-10 text-right">{star === 5 ? '12k' : star === 4 ? '2.5k' : '500'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-8">
                            <h4 className="font-bold text-gray-800 border-b border-gray-50 pb-2">Review Images</h4>
                            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                {product.images.map((img, i) => (
                                    <img key={i} src={img} alt="" className="w-16 h-16 rounded object-cover border border-gray-100" />
                                ))}
                            </div>

                            <div className="space-y-6">
                                {[1, 2].map((i) => (
                                    <div key={i} className="pb-6 border-b border-gray-50 last:border-0">
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                                                {i === 1 ? 'RK' : 'AM'}
                                            </div>
                                            <div>
                                                <div className="text-sm font-bold text-gray-800">{i === 1 ? 'Rahul Kumar' : 'Anjali M.'}</div>
                                                <div className="flex items-center gap-2">
                                                    <div className="bg-[#038d63] text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                                        5 <FaStar className="text-[6px]" />
                                                    </div>
                                                    <span className="text-[10px] text-gray-400">Verified Buyer • 2 days ago</span>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 leading-relaxed mb-3">
                                            {i === 1 
                                              ? "Perfect fit and very comfortable. The material is high quality and looks premium. Exactly like the pictures." 
                                              : "Value for money! Fast delivery and packaging was good. Will definitely buy again."}
                                        </p>
                                        <div className="flex gap-2">
                                            <img src={product.images[0]} className="w-12 h-12 rounded border border-gray-50" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Similar Products */}
                {relatedProducts.length > 0 && (
                    <div className="mt-8 bg-white p-6 shadow-sm rounded-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 uppercase tracking-tight">Similar Products</h2>
                                <p className="text-xs text-gray-400 mt-1">Products recommended based on your interests</p>
                            </div>
                            <Link to="/" className="text-primary text-sm font-bold hover:underline">View All</Link>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                            {relatedProducts.slice(0, 12).map(p => (
                                <Link key={p._id} to={`/product/${p._id}`} className="flex flex-col group transition-all duration-300 rounded border border-gray-200 bg-white relative overflow-hidden h-fit">
                                    <div className="w-full aspect-square overflow-hidden bg-white flex items-center justify-center relative p-2">
                                        <img src={p.images[0]} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-700" />
                                        {p.rating > 4.5 && (
                                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600/90 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full shadow-lg uppercase whitespace-nowrap z-20 flex items-center gap-0.5">
                                                MUST <div className="bg-white rounded-full w-2 h-2 flex items-center justify-center"><FaStar className="text-blue-600 text-[5px]" /></div> BUY
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex flex-col p-2 pt-0 gap-0.5">
                                        <h3 className="text-[10px] text-blue-600 font-medium line-clamp-1 group-hover:underline transition-all cursor-pointer">{p.name}</h3>
                                        <div className="flex items-baseline gap-2">
                                            <span className="font-bold text-[11px] text-blue-700 leading-none">₹{p.price.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex items-center gap-1 mt-0.5">
                                            <span className="text-[10px] font-bold text-blue-600">{p.rating}★</span>
                                            <span className="text-[9px] text-blue-500 font-medium underline">{p.numReviews} Reviews</span>
                                        </div>
                                        <span className="text-[10px] font-bold text-blue-600 mt-0.5">Free Delivery</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Recently Viewed */}
                {recentlyViewed.length > 0 && (
                    <div className="mt-8 bg-white p-6 shadow-sm rounded-sm border border-gray-100">
                        <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">Recently Viewed</h2>
                        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
                            {recentlyViewed.map(p => (
                                <Link key={p._id} to={`/product/${p._id}`} className="min-w-[150px] flex flex-col items-center gap-2 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                                    <div className="w-24 h-24 overflow-hidden flex items-center justify-center">
                                        <img src={p.images[0]} alt={p.name} className="max-h-full max-w-full object-contain" />
                                    </div>
                                    <h3 className="text-xs text-gray-500 text-center line-clamp-1">{p.name}</h3>
                                    <div className="font-bold text-sm">₹{p.price.toLocaleString('en-IN')}</div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <Footer />
            <LoginModal
                isOpen={isLoginModalOpen}
                onClose={() => setIsLoginModalOpen(false)}
            />
        </div>
    );
};

export default ProductDetails;
