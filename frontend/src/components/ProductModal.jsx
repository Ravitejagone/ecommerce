import React, { useState } from 'react';

const ProductModal = ({ isOpen, onClose, onSave, product }) => {
    const [formData, setFormData] = useState(product || {
        name: '',
        price: 0,
        images: [''],
        brand: '',
        category: '',
        countInStock: 0,
        description: ''
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ width: '500px', padding: '24px' }}>
                <h2 className="text-xl font-bold mb-6 uppercase">{product ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded-sm"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price</label>
                            <input
                                type="number"
                                className="w-full border p-2 rounded-sm"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Stock</label>
                            <input
                                type="number"
                                className="w-full border p-2 rounded-sm"
                                value={formData.countInStock}
                                onChange={(e) => setFormData({ ...formData, countInStock: Number(e.target.value) })}
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Brand</label>
                            <input
                                type="text"
                                className="w-full border p-2 rounded-sm"
                                value={formData.brand}
                                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Category</label>
                            <select
                                className="w-full border p-2 rounded-sm"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Mobiles">Mobiles</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Home">Home</option>
                                <option value="Appliances">Appliances</option>
                                <option value="Grocery">Grocery</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image URL</label>
                        <input
                            type="text"
                            className="w-full border p-2 rounded-sm"
                            value={formData.images[0]}
                            onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
                        <textarea
                            className="w-full border p-2 rounded-sm"
                            rows="3"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button type="button" onClick={onClose} className="flex-1 border p-2 font-bold uppercase text-xs">Cancel</button>
                        <button type="submit" className="flex-1 bg-primary text-white p-2 font-bold uppercase text-xs shadow">Save Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductModal;
