import React, { useState, useMemo } from 'react';

export default function Sales({ bills }) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });

  const monthlyData = useMemo(() => {
    const [year, month] = selectedMonth.split('-');
    const monthNumber = parseInt(month) - 1;

    const monthBills = bills.filter(bill => {
      const billDate = new Date(bill.date);
      return billDate.getFullYear() === parseInt(year) &&
             billDate.getMonth() === monthNumber;
    });

    // Calculate statistics
    const totalRevenue = monthBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
    const totalBills = monthBills.length;
    const avgBill = totalBills > 0 ? (totalRevenue / totalBills).toFixed(2) : 0;

    // Item-wise sales
    const itemSales = {};
    monthBills.forEach(bill => {
      bill.items.forEach(item => {
        if (!itemSales[item.name]) {
          itemSales[item.name] = { quantity: 0, revenue: 0 };
        }
        itemSales[item.name].quantity += item.quantity;
        itemSales[item.name].revenue += item.price * item.quantity;
      });
    });

    // Payment method breakdown
    const paymentBreakdown = {};
    monthBills.forEach(bill => {
      if (!paymentBreakdown[bill.paymentMethod]) {
        paymentBreakdown[bill.paymentMethod] = { count: 0, amount: 0 };
      }
      paymentBreakdown[bill.paymentMethod].count += 1;
      paymentBreakdown[bill.paymentMethod].amount += bill.totalAmount;
    });

    // Daily sales
    const dailySales = {};
    monthBills.forEach(bill => {
      const billDate = new Date(bill.date);
      const dateKey = billDate.toLocaleDateString();
      if (!dailySales[dateKey]) {
        dailySales[dateKey] = { count: 0, amount: 0 };
      }
      dailySales[dateKey].count += 1;
      dailySales[dateKey].amount += bill.totalAmount;
    });

    return {
      totalRevenue,
      totalBills,
      avgBill,
      itemSales: Object.entries(itemSales).sort((a, b) => b[1].revenue - a[1].revenue),
      paymentBreakdown,
      dailySales: Object.entries(dailySales).sort((a, b) => new Date(a[0]) - new Date(b[0])),
    };
  }, [bills, selectedMonth]);

  const availableMonths = useMemo(() => {
    const months = new Set();
    bills.forEach(bill => {
      const date = new Date(bill.date);
      months.add(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`);
    });
    return Array.from(months).sort().reverse();
  }, [bills]);

  const formatMonth = (monthStr) => {
    const [year, month] = monthStr.split('-');
    return new Date(year, parseInt(month) - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      {/* Month Selector */}
   

      {availableMonths.length === 0 ? (
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <p className="text-gray-500 text-lg">No sales data available yet.</p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
              <p className="text-sm font-medium text-blue-100 mb-2">Total Revenue</p>
              <p className="text-3xl font-bold">₹{monthlyData.totalRevenue.toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
              <p className="text-sm font-medium text-green-100 mb-2">Total Bills</p>
              <p className="text-3xl font-bold">{monthlyData.totalBills}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
              <p className="text-sm font-medium text-purple-100 mb-2">Average Bill</p>
              <p className="text-3xl font-bold">₹{monthlyData.avgBill}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-lg p-6 text-white">
              <p className="text-sm font-medium text-orange-100 mb-2">Total Items Sold</p>
              <p className="text-3xl font-bold">{monthlyData.itemSales.reduce((sum, [_, data]) => sum + data.quantity, 0)}</p>
            </div>
          </div>

          {/* Item-wise Sales */}
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Top Selling Items</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm sm:text-base">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-300">
                    <th className="px-4 py-2 text-left font-semibold text-gray-800">Item Name</th>
                    <th className="px-4 py-2 text-center font-semibold text-gray-800">Qty Sold</th>
                    <th className="px-4 py-2 text-right font-semibold text-gray-800">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.itemSales.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="px-4 py-4 text-center text-gray-500">No sales data</td>
                    </tr>
                  ) : (
                    monthlyData.itemSales.map(([itemName, data]) => (
                      <tr key={itemName} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-800">{itemName}</td>
                        <td className="px-4 py-3 text-center text-gray-700">{data.quantity}</td>
                        <td className="px-4 py-3 text-right font-semibold text-orange-600">₹{data.revenue}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Payment Methods</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {Object.entries(monthlyData.paymentBreakdown).map(([method, data]) => (
                <div key={method} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <p className="font-semibold text-gray-800 mb-2">
                    {method === 'cash' ? '💵 Cash' :
                     method === 'card' ? '💳 Card' :
                     '📱 UPI'}
                  </p>
                  <p className="text-lg font-bold text-orange-600">₹{data.amount}</p>
                  <p className="text-sm text-gray-600">{data.count} transaction{data.count !== 1 ? 's' : ''}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Sales Chart */}
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Daily Sales</h2>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {monthlyData.dailySales.map(([date, data]) => {
                const maxRevenue = Math.max(...monthlyData.dailySales.map(d => d[1].amount));
                const percentage = (data.amount / maxRevenue) * 100;
                return (
                  <div key={date}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-800">{date}</span>
                      <span className="text-sm font-bold text-orange-600">₹{data.amount} ({data.count})</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-orange-400 to-red-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
