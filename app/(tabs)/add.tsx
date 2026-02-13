import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { FontAwesome6 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Movie } from '../../types';

export default function AddScreen() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [genre, setGenre] = useState('');
  const [imageUrl, setImageUrl] = useState(''); // State สำหรับรูปภาพ
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const genres = [
    { label: 'แอคชั่น', icon: 'fire', color: '#FF4500' },
    { label: 'ตลก', icon: 'face-laugh', color: '#FFD700' },
    { label: 'ดราม่า', icon: 'masks-theater', color: '#9370DB' },
    { label: 'สยองขวัญ', icon: 'ghost', color: '#2F4F4F' },
  ];

  const onSave = async () => {
    if (!title || !genre) return Alert.alert('ข้อมูลไม่ครบ', 'กรุณาใส่ชื่อหนังและเลือกประเภทนะครับ');

    const newMovie: Movie = {
      id: Date.now().toString(),
      title,
      description: desc,
      genre,
      imageUrl,
      date: new Date().toISOString(),
      releaseDate: date.toISOString(),
    };

    try {
      const res = await AsyncStorage.getItem('movie_data');
      const list = res ? JSON.parse(res) : [];
      await AsyncStorage.setItem('movie_data', JSON.stringify([newMovie, ...list]));

      // ✅ เคลียร์ค่าหลังจากบันทึกสำเร็จ
      setTitle('');
      setDesc('');
      setGenre('');
      setImageUrl('');
      setDate(new Date());

      Alert.alert('สำเร็จ', 'บันทึกหนังลงลิสต์เรียบร้อยแล้ว!', [
        { text: 'ตกลง', onPress: () => router.push('/(tabs)') }
      ]);
    } catch (e) {
      Alert.alert('Error', 'ไม่สามารถบันทึกได้');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}><Text style={styles.headerTitle}>เพิ่มหนังเรื่องใหม่ 🎬</Text></View>
      
      <ScrollView contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
        <Text style={styles.label}>เลือกประเภท</Text>
        <View style={styles.genreGrid}>
          {genres.map(g => (
            <TouchableOpacity 
              key={g.label} 
              style={[styles.genreItem, genre === g.label && { backgroundColor: g.color, borderColor: g.color }]} 
              onPress={() => setGenre(g.label)}
            >
              <FontAwesome6 name={g.icon as any} size={18} color={genre === g.label ? '#FFF' : g.color} />
              <Text style={[styles.genreText, genre === g.label && { color: '#FFF' }]}>{g.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>ชื่อภาพยนตร์</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="เช่น Spider-Man" />

        <Text style={styles.label}>URL รูปภาพหน้าปก (ถ้ามี)</Text>
        <TextInput style={styles.input} value={imageUrl} onChangeText={setImageUrl} placeholder="https://..." keyboardType="url" />

        <Text style={styles.label}>เรื่องย่อ / รีวิวสั้นๆ</Text>
        <TextInput style={[styles.input, { height: 80 }]} value={desc} onChangeText={setDesc} placeholder="ดูแล้วเป็นยังไงบ้าง..." multiline />

        <Text style={styles.label}>วันที่เข้าฉาย / วันที่ดู</Text>
        <TouchableOpacity style={styles.dateInput} onPress={() => setShowPicker(true)}>
          <FontAwesome6 name="calendar-days" size={18} color="#FF8C00" />
          <Text style={{ marginLeft: 10, fontSize: 16 }}>{date.toLocaleDateString('th-TH')}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker 
            value={date} 
            mode="date" 
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(e, d) => { setShowPicker(false); if(d) setDate(d); }} 
          />
        )}

        <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
          <Text style={styles.saveBtnText}>บันทึกลงคลัง</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { padding: 20, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#EEE' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  label: { fontSize: 15, fontWeight: 'bold', marginBottom: 8, marginTop: 15, color: '#555' },
  genreGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  genreItem: { width: '48%', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#DDD', alignItems: 'center', marginBottom: 10, flexDirection: 'row', justifyContent: 'center', backgroundColor: '#FFF' },
  genreText: { marginLeft: 8, fontWeight: 'bold', color: '#666' },
  input: { backgroundColor: '#FFF', padding: 15, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: '#EEE' },
  dateInput: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#EEE' },
  saveBtn: { backgroundColor: '#FF8C00', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 30, marginBottom: 50 },
  saveBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});