import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const allOrders = [
  {
    id: '1',
    image: require('../Images/chococake.jpeg'),
    items: ['Chocolate Cake', 'Cupcake'],
    status: 'New',
    time: '3:45 PM',
  },
  {
    id: '2',
    image: require('../Images/strawberrycake.jpeg'),
    items: ['Strawberry Cake'],
    status: 'Preparing',
    time: '3:48 PM',
  },
  {
    id: '3',
    image: require('../Images/balckforest.jpeg'),
    items: ['Black Forest'],
    status: 'Ready',
    time: '3:50 PM',
  },
  {
    id: '4',
    image: require('../Images/redvelvet.jpeg'),
    items: ['Red Velvet Cake'],
    status: 'Urgent',
    time: '3:52 PM',
  },
];

const FILTERS = ['All', 'New', 'Preparing', 'Ready', 'Urgent'];

export default function HomeScreen({ navigation }) {
  const [filter, setFilter] = useState('All');

  const filteredOrders =
    filter === 'All'
      ? allOrders
      : allOrders.filter(order => order.status === filter);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.orderCard, item.status === 'Urgent' && styles.urgentCard]}
      onPress={() => navigation.navigate('OrderDetail', { order: item })}
    >
      <Image source={item.image} style={styles.cakeImage} />

      <View style={styles.orderContent}>
        <Text style={styles.orderTitle}>{item.items[0]}</Text>
        <Text style={styles.orderTime}>🕒 {item.time}</Text>
        <Text style={styles.orderItems}>
          {item.items.length > 1 ? item.items.join(', ') : ''}
        </Text>

        <View style={[styles.statusTag, statusColor(item.status).bg]}>
          <Text style={[styles.statusText, statusColor(item.status).text]}>
            {item.status}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🎂 Kitchen Orders</Text>

      {/* Filters */}
      <View style={styles.tabs}>
        {FILTERS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              filter === tab && styles.activeTabButton,
            ]}
            onPress={() => setFilter(tab)}
          >
            <Text
              style={[
                styles.tabText,
                filter === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Order History Button */}
      <TouchableOpacity
        style={styles.historyButton}
        onPress={() => navigation.navigate('OrderHistoryScreen')}
      >
        <Text style={styles.historyButtonText}>📜 View Order History</Text>
      </TouchableOpacity>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const statusColor = status => {
  switch (status) {
    case 'New':
      return {
        bg: { backgroundColor: '#FCE4EC' },
        text: { color: '#E91E63' },
      };
    case 'Preparing':
      return {
        bg: { backgroundColor: '#FFF3E0' },
        text: { color: '#FB8C00' },
      };
    case 'Ready':
      return {
        bg: { backgroundColor: '#E8F5E9' },
        text: { color: '#43A047' },
      };
    case 'Urgent':
      return {
        bg: { backgroundColor: '#FFEBEE' },
        text: { color: '#D32F2F' },
      };
    default:
      return {
        bg: { backgroundColor: '#E0E0E0' },
        text: { color: '#424242' },
      };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F7',
    padding: 16,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginTop: 30,
    marginBottom:20,
  },
  tabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#F8BBD0',
    borderRadius: 20,
  },
  activeTabButton: {
    backgroundColor: '#C2185B',
  },
  tabText: {
    fontSize: 14,
    color: '#880E4F',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#fff',
  },
  historyButton: {
    backgroundColor: '#388E3C',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  historyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0.5, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
  },
  urgentCard: {
    borderColor: '#D32F2F',
    borderWidth: 1.5,
    backgroundColor: '#FFEBEE',
  },
  cakeImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
  },
  orderContent: {
    flex: 1,
    justifyContent: 'center',
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6A1B9A',
  },
  orderTime: {
    fontSize: 13,
    color: '#757575',
    marginVertical: 2,
  },
  orderItems: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
  },
  statusTag: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
