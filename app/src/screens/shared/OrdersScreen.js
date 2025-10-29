import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { OrderAPI } from '../../services/api';

export default function OrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]); // ✅ removed <Order[]>

  useEffect(() => {
    if (!user) return;
    OrderAPI.listMine(user.id)
      .then((r) => setOrders(r.data))
      .catch((err) => console.error('Failed to load orders:', err));
  }, [user]);

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 8 }}>
            <Text>Order #{item.id.slice(0, 6)}</Text>
            <Text>Status: {item.status}</Text>
            <Text>Total: Rs. {Number(item.total).toFixed(2)}</Text>
            <Text>Items: {item.items?.length}</Text>
          </View>
        )}
      />
    </View>
  );
}
