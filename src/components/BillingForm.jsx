import React, { useState } from 'react';

const MENU_ITEMS = [
  { 
    name: 'Parotta', 
    price: 15, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071820.jpg' 
  },
  { 
    name: 'Chapathi', 
    price: 20, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-vladimir-waikar-1959075778-28885201.jpg' 
  },
  { 
    name: 'Chicken', 
    price: 100, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071813.jpg' 
  },
  { 
    name: 'Beef', 
    price: 120, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-novkov-visuals-34636462.jpg' 
  },
  { 
    name: 'Omelet', 
    price: 30, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071827.jpg' 
  },
  { 
    name: 'Half Boil', 
    price: 30, 
    image: 'https://ik.imagekit.io/zioyngcve/Billing/pexels-mithulvarshan-5092563.jpg' 
  },
];

export default function BillingForm({ onAddBill }) {
  const [items, setItems] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const addItem = (menuItem) => {
    const existingItem = items.find(item => item.name === menuItem.name);
    if (existingItem) {
      setItems(items.map(item =>
        item.name === menuItem.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setItems([...items, { ...menuItem, quantity: 1 }]);
    }
  };

  const updateQuantity = (index, quantity) => {
    if (quantity <= 0) {
      removeItem(index);
    } else {
      const newItems = [...items];
      newItems[index].quantity = quantity;
      setItems(newItems);
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const getTotalAmount = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('Please add at least one item');
      return;
    }

    const bill = {
      customerName: customerName || 'Walk-in',
      items: items,
      totalAmount: getTotalAmount(),
      paymentMethod: paymentMethod,
    };

    onAddBill(bill);
    
    // Reset form
    clearForm();
    alert('Bill saved successfully!');
  };

  const clearForm = () => {
    setItems([]);
    setCustomerName('');
    setPaymentMethod('cash');
  };

  const totalAmount = getTotalAmount();

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">New Bill</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name (Optional)</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        {/* Menu Items */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Select Items</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => addItem(item)}
                className="relative group h-40 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-gray-300 hover:border-orange-500"
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-3">
                  <h3 className="font-bold text-white text-sm">{item.name}</h3>
                  <p className="text-yellow-300 font-semibold">₹{item.price}</p>
                </div>
                <div className="absolute inset-0 bg-orange-500 opacity-0 group-hover:opacity-30 transition-opacity"></div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Items */}
        {items.length > 0 && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-3">Selected Items</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {items.map((item, index) => (
                <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-600">₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(index, item.quantity - 1)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(index, item.quantity + 1)}
                      className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="px-2 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm ml-2"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Method */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="cash">💵 Cash</option>
            
          </select>
        </div>

        {/* Total */}
        {items.length > 0 && (
          <div className="bg-gradient-to-r from-orange-100 to-red-100 p-4 rounded-lg border-2 border-orange-500">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Total Amount:</span>
              <span className="text-2xl font-bold text-orange-600">₹{totalAmount}</span>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={items.length === 0}
            className={`flex-1 py-3 rounded-lg font-bold text-white text-lg transition-all ${
              items.length > 0
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 cursor-pointer'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            💾 Save Bill
          </button>
          <button
            type="button"
            onClick={clearForm}
            className="flex-1 py-3 rounded-lg font-bold text-white text-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all"
          >
            🗑️ Clear
          </button>
        </div>
      </form>
    </div>
  );
}
