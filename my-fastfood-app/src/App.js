import React, { useState } from 'react';

function App() {
  const menuItems = [
    { id: 1, name: 'Hamburger', price: 10 },
    { id: 2, name: 'Cheeseburger', price: 12 },
    { id: 3, name: 'Fries', price: 5 },
    { id: 4, name: 'Onion Rings', price: 7 }
  ];

  // dùng state để quản lý đơn hàng
  const [orderItems, setOrderItems] = useState([]);

  const handleOrder = (menuItem) => {
    setOrderItems(prev => {
      const existing = prev.find(item => item.id === menuItem.id);
      if (existing) {
        // tăng quantity
        return prev.map(item =>
          item.id === menuItem.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // thêm mục mới với quantity 1
        return [...prev, { ...menuItem, quantity: 1 }];
      }
    });
  };

  const total = orderItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Menu</h1>
      <ul>
        {menuItems.map((menuItem) => (
          <li key={menuItem.id} style={{ marginBottom: 8 }}>
            <span style={{ marginRight: 12 }}>{menuItem.name}</span>
            <span style={{ marginRight: 12 }}>${menuItem.price.toFixed(2)}</span>
            <button onClick={() => handleOrder(menuItem)}>Order</button>
          </li>
        ))}
      </ul>

      <h2>Order</h2>
      {orderItems.length === 0 ? (
        <p>Chưa có món nào.</p>
      ) : (
        <ul>
          {orderItems.map((orderItem) => (
            <li key={orderItem.id} style={{ marginBottom: 6 }}>
              <span style={{ marginRight: 12 }}>{orderItem.name}</span>
              <span style={{ marginRight: 12 }}>
                ${ (orderItem.price * orderItem.quantity).toFixed(2) }
              </span>
              <span>Qty: {orderItem.quantity}</span>
            </li>
          ))}
        </ul>
      )}

      <h3>Tổng: ${total.toFixed(2)}</h3>
    </div>
  );
}

export default App;
