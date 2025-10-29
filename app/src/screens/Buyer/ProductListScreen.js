import React, { useEffect, useState } from 'react';
import { ScrollView, TextInput } from 'react-native';
import ProductCard from '../../components/ProductCard';
import { ProductAPI, CartAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function ProductListScreen({ navigation }) {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    ProductAPI.list({ search: q }).then(r => setList(r.data));
  }, [q]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <TextInput
        placeholder="Search products"
        value={q}
        onChangeText={setQ}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 12 }}
      />
      {list.map(p => (
        <ProductCard
          key={p.id}
          item={p}
          onPress={() => navigation.navigate('ProductDetails', { id: p.id })}
          onAdd={() => user && CartAPI.add({ buyerId: user.id, productId: p.id, quantity: 1 })}
        />
      ))}
    </ScrollView>
  );
}
