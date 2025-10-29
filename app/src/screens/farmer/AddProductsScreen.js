import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { ProductAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function AddProductScreen({ route, navigation }) {
  const editId = route?.params?.id;
  const { user } = useAuth();

  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('VEGETABLE');

  useEffect(() => {
    if (editId) {
      ProductAPI.get(editId).then(r => {
        const p = r.data;
        setName(p.name);
        setImage(p.image);
        setDescription(p.description || '');
        setPrice(String(p.price));
        setStock(String(p.stock));
        setCategory(p.category);
      });
    }
  }, [editId]);

  const save = async () => {
    if (!user) return;
    const payload = {
      name,
      image,
      description,
      price: Number(price),
      stock: Number(stock),
      farmerId: user.id,
      category,
    };
    try {
      if (editId) await ProductAPI.update(editId, payload);
      else await ProductAPI.create(payload);
      Alert.alert('Saved');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e?.response?.data?.error || e.message);
    }
  };

  return (
    <View style={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>
        {editId ? 'Edit' : 'Add'} Product
      </Text>
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Stock"
        keyboardType="numeric"
        value={stock}
        onChangeText={setStock}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <Button
        title={`Category: ${category}`}
        onPress={() =>
          setCategory(category === 'VEGETABLE' ? 'FRUITS' : 'VEGETABLE')
        }
      />
      <Button title="Save" onPress={save} />
    </View>
  );
}
