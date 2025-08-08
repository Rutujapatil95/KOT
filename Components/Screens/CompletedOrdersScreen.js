// screens/CompletedOrdersScreen.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CompletedOrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadCompletedOrders = async () => {
      const data = await AsyncStorage.getItem('completedOrders');
      if (data) setOrders(JSON.parse(data));
    };
    loadCompletedOrders();
  }, []);

  const filterOrders = () => {
    const now = new Date();
    return orders.filter((order) => {
      const orderDate = new Date(order.completedAt);
      if (filter === 'today') {
        return (
          orderDate.getDate() === now.getDate() &&
          orderDate.getMonth() === now.getMonth() &&
          orderDate.getFullYear() === now.getFullYear()
        );
      } else if (filter === '7days') {
        const diff = (now - orderDate) / (1000 * 60 * 60 * 24);
        return diff <= 7;
      }
      return true;
    });
  };

  const clearOrders = async () => {
    await AsyncStorage.removeItem('completedOrders');
    setOrders([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Completed Orders</Text>

      <View style={styles.filterRow}>
        {['all', 'today', '7days'].map((key) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.filterButton,
              filter === key && styles.activeFilter,
            ]}
            onPress={() => setFilter(key)}
          >
            <Text style={styles.filterText}>{key.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.clearButton]}
          onPress={() =>
            Alert.alert('Clear History', 'Are you sure?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Clear', style: 'destructive', onPress: clearOrders },
            ])
          }
        >
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filterOrders()}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <Text style={styles.orderId}>Order ID: {item.id}</Text>
            <Text style={styles.orderSource}>Source: {item.orderSource}</Text>
            <Text style={styles.orderTime}>
              Completed: {new Date(item.completedAt).toLocaleString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No orders found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#FFF7F0' ,},
  header: { fontSize: 24, fontWeight: 'bold', color: '#D23F57', marginTop: 30 ,marginBottom:20,},
  filterRow: { flexDirection: 'row', marginBottom: 12, flexWrap: 'wrap' },
  filterButton: {
    backgroundColor: '#eee',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginRight: 10,
  },
  activeFilter: {
    backgroundColor: '#D23F57',
  },
  filterText: { color: '#333', fontWeight: '600' },
  clearButton: {
    backgroundColor: '#555',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  clearText: { color: '#fff', fontWeight: '600' },
  orderItem: {
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  orderId: { fontSize: 16, fontWeight: 'bold' },
  orderSource: { fontSize: 14, color: '#555' },
  orderTime: { fontSize: 12, color: '#999' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#888' },
});
