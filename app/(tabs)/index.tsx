import React, { useState, useCallback } from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import MovieCard from '../../components/MovieCard';
import { Movie } from '../../types';

export default function Dashboard() {
  const [sections, setSections] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  const loadData = async () => {
    const res = await AsyncStorage.getItem('movie_data');
    const data: Movie[] = res ? JSON.parse(res) : [];
    setTotal(data.length);
    
    const grouped = data.reduce((acc: any, item) => {
      const dateKey = new Date(item.date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
      if (!acc[dateKey]) acc[dateKey] = [];
      acc[dateKey].push(item);
      return acc;
    }, {});

    setSections(Object.keys(grouped).map(key => ({ title: key, data: grouped[key] })));
  };

  useFocusEffect(useCallback(() => { loadData(); }, []));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>รายการหนังของฉัน 🍿</Text>
        <View style={styles.badge}><Text style={styles.badgeText}>{total} เรื่อง</Text></View>
      </View>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MovieCard item={item} />}
        renderSectionHeader={({ section: { title } }) => <Text style={styles.sectionHeader}>{title}</Text>}
        contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
        stickySectionHeadersEnabled={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  badge: { backgroundColor: '#FF8C00', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  badgeText: { color: '#FFF', fontWeight: 'bold' },
  sectionHeader: { fontSize: 16, fontWeight: 'bold', color: '#999', marginVertical: 10 }
});