import React from 'react';
import { View, Text, Image, Button } from 'react-native';

export default function ProductCard({ item, onPress, onAdd }) {
  return (
    <View style={{ borderWidth: 1, borderRadius: 12, overflow: 'hidden', marginBottom: 12 }}>
      <Image source={{ uri: item.image }} style={{ height: 160 }} />
      <View style={{ padding: 12, gap: 8 }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.name}</Text>
        <Text numberOfLines={2} style={{ color: '#444' }}>
          {item.description}
        </Text>
        <Text style={{ fontWeight: '700' }}>Rs. {item.price.toFixed(2)}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Button title="Details" onPress={onPress} />
          {onAdd && <Button title="Add" onPress={onAdd} />}
        </View>
      </View>
    </View>
  );
}
