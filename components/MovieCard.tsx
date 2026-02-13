import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { Movie } from '../types';

export default function MovieCard({ item }: { item: Movie }) {
  const defaultImage = 'https://via.placeholder.com/150?text=No+Image';

  return (
    <View style={styles.card}>
      <Image 
        source={{ uri: item.imageUrl || defaultImage }} 
        style={styles.image} 
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.genreText}>
          {item.genre} • {new Date(item.releaseDate).toLocaleDateString('th-TH')}
        </Text>
        {item.description ? <Text style={styles.desc} numberOfLines={1}>{item.description}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFF', borderRadius: 15, flexDirection: 'row', marginBottom: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, overflow: 'hidden' },
  image: { width: 80, height: 110, backgroundColor: '#EEE' },
  info: { flex: 1, padding: 12, justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: 'bold', color: '#333' },
  genreText: { fontSize: 13, color: '#FF8C00', marginTop: 4, fontWeight: '600' },
  desc: { fontSize: 12, color: '#888', marginTop: 6, fontStyle: 'italic' }
});