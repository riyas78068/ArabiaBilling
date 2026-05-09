import React, { useState } from 'react';

const MENU_ITEMS = [
  { 
    name: 'Parotta', 
    price: 15, 
    img: "https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071820.jpg",
    },
  { 
    name: 'Chapathi', 
    price: 20, 
    img: "https://ik.imagekit.io/zioyngcve/Billing/pexels-vladimir-waikar-1959075778-28885201.jpg",
  },
  { 
    name: 'Chicken', 
    price: 100, 
    img: "https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071813.jpg",
  },
  { 
    name: 'Beef', 
    price: 120,
    img:"https://ik.imagekit.io/zioyngcve/Billing/pexels-novkov-visuals-34636462.jpghttps://ik.imagekit.io/zioyngcve/Billing/pexels-mithulvarshan-8408994.jpg",
  },
  { 
    name: 'Omelet', 
    price: 30, 
    img: "https://ik.imagekit.io/zioyngcve/Billing/pexels-miltonphotography-35071827.jpg",
  },
  { 
    name: 'Half Boil', 
    price: 30,
    igm: "https://ik.imagekit.io/zioyngcve/Billing/pexels-mithulvarshan-5092563.jpg", 
  },
];

export default function EditBillModal({ bill, onSave, onClose }) {
  const [items, setItems] = useState(bill.items);
  const [customerName, setCustomerName] = useState(bill.customerName);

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

  const addItem = (menuItem) => {
    const existingItem = items.find(item => item.name === menuItem.name);
    if (existingItem) {
      const newItems = items.map(item =>
        item.name === menuItem.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setItems(newItems);
    } else {
      setItems([...items, { ...menuItem, quantity: 1 }]);
    }
  };

  const getTotalAmount = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleSave = () => {
    if (items.length === 0) {
      alert('Please add at least one item');
      return;
    }
    onSave({
      customerName: customerName || 'Walk-in',
      items: items,
      totalAmount: getTotalAmount(),
      paymentMethod: bill.paymentMethod,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-h-[90vh] overflow-y-auto max-w-2xl w-full p-4 sm:p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit Bill</h2>

        {/* Customer Name */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        {/* Menu Items to Add */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Add More Items</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => addItem(item)}
                className="relative group h-32 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all border-2 border-gray-300 hover:border-orange-500"
              >
                <img 
                  src={item.img} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-2">
                  <h3 className="font-bold text-white text-xs">{item.name}</h3>
                  <p className="text-yellow-300 font-semibold text-xs">₹{item.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Current Items */}
        <div className="mb-4">
          <h3 className="font-semibold text-gray-800 mb-3">Current Items</h3>
          <div className="space-y-2">
            {items.map((item, index) => (
              <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200">
                <div>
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

        {/* Total */}
        <div className="bg-orange-100 p-4 rounded-lg border-2 border-orange-500 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-gray-800">Total Amount:</span>
            <span className="text-2xl font-bold text-orange-600">₹{getTotalAmount()}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 flex-col sm:flex-row">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
          >
            ✓ Save Changes
          </button>
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
