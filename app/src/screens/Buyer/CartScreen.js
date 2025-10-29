import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { CartAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function CartScreen() {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);

  const load = async () => {
    if (!user) return;
    const r = await CartAPI.getCart(user.id);
    setCart(r.data);
  };

  useEffect(() => { load(); }, []);

  const total = cart?.items?.reduce((s, i) => s + i.price * i.quantity, 0) || 0;

  return (
    <View style={{ padding: 16, gap: 12, flex: 1 }}>
      <FlatList
        data={cart?.items || []}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderWidth: 1, borderRadius: 8, marginBottom: 8 }}>
            <Text>{item.product?.name}</Text>
            <Text>Qty: {item.quantity}</Text>
            <Text>Price: {item.price}</Text>
            <Button
              title="Remove"
              onPress={async () => {
                await CartAPI.removeItem(item.id);
                await load();
              }}
            />
          </View>
        )}
      />
      <Text style={{ fontWeight: '700' }}>Total: Rs. {total.toFixed(2)}</Text>
      <Button
        title="Checkout"
        onPress={async () => {
          if (!user) return;
          await CartAPI.checkout(user.id);
          await load();
        }}
      />
    </View>
  );
}
