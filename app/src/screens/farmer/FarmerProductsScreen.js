import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { ProductAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function FarmerProductsScreen({ navigation }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const load = async () => {
    const r = await ProductAPI.list({});
    const mine = r.data.filter(p => p.farmerId === user?.id);
    setItems(mine);
  };

  useEffect(() => { load(); }, []);

  return (
    <View style={{ padding: 16 }}>
      <Button title="Add New Product" onPress={() => navigation.navigate('Add Product')} />
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 6 }}>
            <Text style={{ fontWeight: '700' }}>{item.name}</Text>
            <Text>Rs. {item.price}</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button
                title="Edit"
                onPress={() => navigation.navigate('Add Product', { id: item.id })}
              />
              <Button
                title="Delete"
                onPress={async () => { 
                  await ProductAPI.remove(item.id); 
                  await load(); 
                }}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}
