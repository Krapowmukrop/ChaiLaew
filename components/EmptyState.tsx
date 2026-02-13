import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <FontAwesome6 name="clapperboard" size={50} color="#DDD" />
      <Text style={styles.text}>ยังไม่มีข้อมูลหนังในลิสต์</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginTop: 50, opacity: 0.6 },
  text: { marginTop: 10, fontSize: 16, color: '#999' }
});