import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { Movie } from '../../types';

export default function ManageScreen() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const loadData = async () => {
    const res = await AsyncStorage.getItem('movie_data');
    if (res) setMovies(JSON.parse(res));
  };

  useFocusEffect(useCallback(() => { loadData(); }, []));

  const deleteMovie = (id: string) => {
    Alert.alert('ยืนยัน', 'ต้องการลบหนังเรื่องนี้ใช่หรือไม่?', [
      { text: 'ยกเลิก', style: 'cancel' },
      { text: 'ลบเลย', style: 'destructive', onPress: async () => {
        const updated = movies.filter(m => m.id !== id);
        setMovies(updated);
        await AsyncStorage.setItem('movie_data', JSON.stringify(updated));
      }}
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>จัดการรายการหนัง</Text>
      <FlatList
        data={movies}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.movieTitle}>{item.title}</Text>
              <Text style={{ color: '#888' }}>{item.genre}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteMovie(item.id)}>
              <FontAwesome6 name="trash-can" size={20} color="#FF4500" />
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  title: { fontSize: 24, fontWeight: 'bold', padding: 20, color: '#333' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  movieTitle: { fontSize: 16, fontWeight: 'bold' }
});