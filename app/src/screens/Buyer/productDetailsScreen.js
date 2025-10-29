import React, { useEffect, useState } from 'react';
import { View, Text, Image, Button } from 'react-native';
import { ProductAPI, CartAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const [p, setP] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    ProductAPI.get(id).then(r => setP(r.data));
  }, [id]);

  if (!p) return null;

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Image source={{ uri: p.image }} style={{ height: 220, borderRadius: 12 }} />
      <Text style={{ fontSize: 22, fontWeight: '700' }}>{p.name}</Text>
      <Text>{p.description}</Text>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>Rs. {p.price?.toFixed?.(2)}</Text>
      {user?.role === 'BUYER' && (
        <Button
          title="Add to cart"
          onPress={() =>
            CartAPI.add({ buyerId: user.id, productId: p.id, quantity: 1 })
          }
        />
      )}
    </View>
  );
}
