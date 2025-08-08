import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

const completedOrders = [
  {
    id: '4',
    orderSource: 'CakeJii App',
    items: ['Vanilla Cake', 'Blueberry Muffin'],
    status: 'Ready',
    time: '2:30 PM',
  },
  {
    id: '5',
    orderSource: 'CakeJii App',
    items: ['Red Velvet Cake'],
    status: 'Ready',
    time: '2:50 PM',
  },
  {
    id: '6',
    orderSource: 'CakeJii App',
    items: ['Chocolate Truffle'],
    status: 'Ready',
    time: '3:10 PM',
  },
];

const getCakeImage = itemName => {
  if (itemName.toLowerCase().includes('vanilla')) return require('../Images/vanilacake.jpeg');
  if (itemName.toLowerCase().includes('blueberry')) return require('../Images/blueberry.jpeg');
  if (itemName.toLowerCase().includes('red velvet')) return require('../Images/redvelvet.jpeg');
  if (itemName.toLowerCase().includes('chocolate')) return require('../Images/chococake.jpeg');
  return require('../Images/offercake8.jpg'); 
};

export default function OrderHistoryScreen({ navigation }) {
  const renderItem = ({ item }) => {
    // Use the first cake image of the order items for display
    const firstItemImage = getCakeImage(item.items[0]);

    return (
      <TouchableOpacity
        style={styles.orderCard}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('OrderDetail', { order: item })}
      >
        <Image source={firstItemImage} style={styles.cakeImage} />
        <View style={styles.orderInfo}>
          <View style={styles.cardTop}>
            <Text style={styles.orderSource}>🍰 {item.orderSource}</Text>
            <Text style={styles.orderTime}>🕒 {item.time}</Text>
          </View>
          <Text style={styles.orderItems}>{item.items.join(', ')}</Text>
          <View style={[styles.statusBadge, getStatusBadgeStyle(item.status)]}>
            <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📜 Completed Orders</Text>
      <FlatList
        data={completedOrders}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const getStatusBadgeStyle = status => {
  switch (status.toLowerCase()) {
    case 'ready':
      return { backgroundColor: '#4CAF50' };
    case 'cancelled':
      return { backgroundColor: '#E53935' };
    case 'preparing':
      return { backgroundColor: '#FB8C00' };
    default:
      return { backgroundColor: '#9E9E9E' };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9F9',
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D81B60',
    marginTop: 30,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 15,
    elevation: 4,
    shadowColor: '#C62828',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    alignItems: 'center',
    marginTop:30,
  },
  cakeImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#F48FB1',
  },
  orderInfo: {
    flex: 1,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderSource: {
    fontSize: 18,
    fontWeight: '700',
    color: '#880E4F',
  },
  orderTime: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
  },
  orderItems: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
    fontWeight: '600',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 30,
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  separator: {
    height: 14,
  },
});
