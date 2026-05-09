import React, { useState } from 'react';
import Header from './components/Header';
import BillingForm from './components/BillingForm';
import BillList from './components/BillList';
import MonthlySales from './components/MonthlySales';

export default function App() {
  const [activeTab, setActiveTab] = useState('billing');
  const [bills, setBills] = useState(() => {
    const saved = localStorage.getItem('bills');
    return saved ? JSON.parse(saved) : [];
  });

  const saveBills = (newBills) => {
    setBills(newBills);
    localStorage.setItem('bills', JSON.stringify(newBills));
  };

  const addBill = (bill) => {
    const newBill = {
      ...bill,
      id: Date.now(),
      date: new Date().toISOString(),
    };
    saveBills([...bills, newBill]);
  };

  const deleteBill = (id) => {
    saveBills(bills.filter(bill => bill.id !== id));
  };

  const updateBill = (id, updatedBill) => {
    saveBills(bills.map(bill => bill.id === id ? { ...updatedBill, id, date: bill.date } : bill));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto p-4 sm:p-6">
        {activeTab === 'billing' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <BillingForm onAddBill={addBill} />
            </div>
            <div className="lg:col-span-2">
              <BillList bills={bills} onDeleteBill={deleteBill} onUpdateBill={updateBill} />
            </div>
          </div>
        )}
        
        {activeTab === 'sales' && (
          <MonthlySales bills={bills} />
        )}
      </main>
    </div>
  );
}
