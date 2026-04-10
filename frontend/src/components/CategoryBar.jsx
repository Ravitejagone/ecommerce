import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const categories = [
    { name: 'Mobiles', image: 'https://rukminim1.flixcart.com/flap/128/128/image/22fddf3c7da4c4f4.png' },
    { name: 'Home', image: 'https://rukminim1.flixcart.com/flap/128/128/image/ab7e2b022a4587dd.jpg' },
    { name: 'Appliances', image: 'https://rukminim1.flixcart.com/flap/128/128/image/0ff199d1bd27eb98.png' },
    { name: 'Beauty', image: 'https://rukminim1.flixcart.com/flap/128/128/image/dff3f7adcf3a90c6.png' },
    { name: 'Furniture', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=128&h=128&fit=crop&q=80' },
    { name: 'Grocery', image: 'https://rukminim1.flixcart.com/flap/128/128/image/29327f40e9c4d26b.png' },
];

const CategoryBar = () => {
    const location = useLocation();
    const currentCategory = location.pathname.startsWith('/category/') 
        ? decodeURIComponent(location.pathname.split('/')[2])
        : '';

    return (
        <div className="category-bar">
            <div className="container category-list">
                {categories.map((cat, idx) => (
                    <Link
                        key={idx}
                        to={`/category/${cat.name.toLowerCase()}`}
                        className={`category-item ${currentCategory.toLowerCase() === cat.name.toLowerCase() ? 'active' : ''}`}
                        style={{ textDecoration: 'none' }}
                    >
                        <img src={cat.image} alt={cat.name} />
                        <span className="category-name">{cat.name}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategoryBar;
