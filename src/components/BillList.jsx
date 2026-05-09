import React, { useState } from 'react';
import EditBillModal from './EditBillModal';

export default function BillList({ bills, onDeleteBill, onUpdateBill }) {
  const [editingBill, setEditingBill] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBills = bills.filter(bill =>
    bill.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedBills = [...filteredBills].sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
        <input
          type="text"
          placeholder="Search by customer name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      {/* Bills List */}
      <div className="space-y-4">
        {sortedBills.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500 text-lg">No bills yet. Create a new bill to get started!</p>
          </div>
        ) : (
          sortedBills.map((bill) => (
            <div key={bill.id} className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4 pb-4 border-b border-gray-200">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800">{bill.customerName}</h3>
                  <p className="text-sm text-gray-600">{formatDate(bill.date)}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    Payment: <span className={`font-semibold ${
                      bill.paymentMethod === 'cash' ? 'text-green-600' :
                      bill.paymentMethod === 'card' ? 'text-blue-600' :
                      'text-purple-600'
                    }`}>
                      {bill.paymentMethod === 'cash' ? '💵 Cash' :
                       bill.paymentMethod === 'card' ? '💳 Card' :
                       '📱 UPI'}
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl sm:text-3xl font-bold text-orange-600">₹{bill.totalAmount}</div>
                  <p className="text-sm text-gray-600">{bill.items.length} items</p>
                </div>
              </div>

              {/* Items */}
              <div className="mb-4">
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {bill.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm sm:text-base">
                      <span className="text-gray-700">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold text-gray-800">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-col sm:flex-row">
                <button
                  onClick={() => setEditingBill(bill)}
                  className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all text-sm sm:text-base"
                >
                  ✎ Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this bill?')) {
                      onDeleteBill(bill.id);
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all text-sm sm:text-base"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal */}
      {editingBill && (
        <EditBillModal
          bill={editingBill}
          onSave={(updatedBill) => {
            onUpdateBill(editingBill.id, updatedBill);
            setEditingBill(null);
          }}
          onClose={() => setEditingBill(null)}
        />
      )}
    </div>
  );
}
