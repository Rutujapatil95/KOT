import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Image,
  Modal,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const initialOrders = [
  {
    id: '101',
    orderSource: 'CakeJii App',
    time: '2:30 PM',
    status: 'New',
    items: [
      {
        id: '1',
        name: 'Chocolate Cake',
        qty: 1,
        image: require('../Images/chococake.jpeg'),
      },
      {
        id: '2',
        name: 'Red Velvet Pastry',
        qty: 2,
        image: require('../Images/redvelvet.jpeg'),
      },
      {
        id: '3',
        name: 'Vanilla Cupcake',
        qty: 3,
        image: require('../Images/cupcake.jpeg'),
      },
    ],
  },
  {
    id: '102',
    orderSource: 'Offline',
    time: '3:15 PM',
    status: 'Pending',
    items: [
      {
        id: '4',
        name: 'Blueberry Muffin',
        qty: 1,
        image: require('../Images/blueberry.jpeg'),
      },
      {
        id: '5',
        name: 'Carrot Cake',
        qty: 2,
        image: require('../Images/carrot.jpeg'),
      },
    ],
  },
  {
    id: '103',
    orderSource: 'Online',
    time: '4:00 PM',
    status: 'Ready',
    items: [
      {
        id: '6',
        name: 'Strawberry Shortcake',
        qty: 1,
        image: require('../Images/strawberrycake.jpeg'),
      },
      {
        id: '7',
        name: 'Black Forest Cake',
        qty: 1,
        image: require('../Images/balckforest.jpeg'),
      },
      {
        id: '8',
        name: 'Lemon Tart',
        qty: 2,
        image: require('../Images/lemonexplo.jpeg'),
      },
    ],
  },
  {
    id: '104',
    orderSource: 'Manual Entry',
    time: '4:45 PM',
    status: 'Urgent',
    items: [
      {
        id: '9',
        name: 'Cheesecake',
        qty: 1,
        image: require('../Images/chessexplo.jpeg'),
      },
      {
        id: '10',
        name: 'Pineapple Pastry',
        qty: 3,
        image: require('../Images/pinappleexplo.jpeg'),
      },
    ],
  },
];

const statuses = ['New', 'Pending', 'Ready', 'Urgent'];

export default function OrderDetailsScreen() {
  const navigation = useNavigation();
  const [orders, setOrders] = useState(initialOrders);
  const [selectedStatus, setSelectedStatus] = useState('New');
  const [showModal, setShowModal] = useState(false);
  const [productName, setProductName] = useState('');
  const [productQty, setProductQty] = useState('');
  const [manualStatus, setManualStatus] = useState('New');

  const filteredOrders = orders.filter(
    order => order.status === selectedStatus,
  );

  const handleAddOrder = () => {
    if (!productName.trim() || !productQty.trim()) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newOrder = {
      id: (Math.random() * 100000).toFixed(0),
      orderSource: 'Manual Entry',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: manualStatus,
      items: [
        {
          id: Date.now().toString(),
          name: productName.trim(),
          qty: parseInt(productQty),
          image: require('../Images/cupcake.jpeg'), 
        },
      ],
    };

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    setShowModal(false);
    setProductName('');
    setProductQty('');
    setManualStatus('New');
    setSelectedStatus(manualStatus); 
  };

  const handleCancelOrder = orderId => {
    Alert.alert('Cancel Order', 'Are you sure you want to cancel this order?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes',
        style: 'destructive',
        onPress: () => {
          setOrders(prev => prev.filter(order => order.id !== orderId));
        },
      },
    ]);
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('SingleOrderDetailScreen', { order: item })
      }
      activeOpacity={0.9}
    >
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderId}>
            Order ID: <Text style={{ color: '#D23F57' }}>{item.id}</Text>
          </Text>
          <Text style={styles.source}>{item.orderSource}</Text>
        </View>
        <Text style={styles.time}>{item.time}</Text>

        {item.items.map(product => (  
          <View key={product.id} style={styles.itemRow}>
            <Image source={product.image} style={styles.itemImage} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName}>{product.name}</Text>
              <Text style={styles.qty}>Qty: {product.qty}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.cancelOrderButton}
          onPress={() => handleCancelOrder(item.id)}
        >
          <Text style={styles.cancelOrderText}>Cancel Order</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.screenHeader}>Order Dashboard</Text>
        <TouchableOpacity
          style={styles.historyButton}
          onPress={() => navigation.navigate('OrderHistoryScreen')}
        >
          <Text style={styles.historyText}>History</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statusContainer}>
        {statuses.map(status => (
          <TouchableOpacity
            key={status}
            style={[
              styles.statusButton,
              selectedStatus === status && styles.selectedStatusButton,
            ]}
            onPress={() => setSelectedStatus(status)}
          >
            <Text
              style={[
                styles.statusText,
                selectedStatus === status && styles.selectedStatusText,
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        onPress={() => setShowModal(true)}
        style={styles.addManualButton}
      >
        <Text style={styles.addManualText}>+ Add Offline Order</Text>
      </TouchableOpacity>

      {filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No orders in "{selectedStatus}" status
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={item => item.id}
          renderItem={renderOrder}
          contentContainerStyle={{ paddingBottom: 80 }}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Offline Order</Text>

            <TextInput
              placeholder="Product Name"
              placeholderTextColor="#000"
              style={styles.input}
              value={productName}
              onChangeText={setProductName}
            />

            <TextInput
              placeholder="Quantity"
              placeholderTextColor="#000"
              style={styles.input}
              keyboardType="numeric"
              value={productQty}
              onChangeText={setProductQty}
            />

            <View style={styles.statusSelector}>
              {statuses.map(status => (
                <TouchableOpacity
                  key={status}
                  style={[
                    styles.statusChoice,
                    manualStatus === status && styles.statusChoiceSelected,
                  ]}
                  onPress={() => setManualStatus(status)}
                >
                  <Text
                    style={[
                      styles.statusChoiceText,
                      manualStatus === status && { color: '#fff' },
                    ]}
                  >
                    {status}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                onPress={handleAddOrder}
                style={styles.confirmButton}
              >
                <Text style={styles.confirmText}>Add Order</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowModal(false)}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF7F0',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  screenHeader: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D23F57',
    letterSpacing: 0.7,
  },
  historyButton: {
    backgroundColor: '#FFDDE0',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginTop: 20,
  },
  historyText: { color: '#D23F57', fontWeight: 'bold', fontSize: 16 },
 
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 8,
  },
  statusButton: {
    paddingVertical: 8,
    paddingHorizontal: 22,
    borderRadius: 25,
    backgroundColor: '#eee',
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedStatusButton: {
    backgroundColor: '#D23F57',
    shadowColor: '#D23F57',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
    elevation: 6,
  },
  statusText: { fontWeight: '600', color: '#333', fontSize: 16 },
  selectedStatusText: { color: '#fff', fontSize: 16 },
  addManualButton: {
    backgroundColor: '#D23F57',
    padding: 12,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 24,
    alignSelf: 'center',
    paddingHorizontal: 30,
  },
  addManualText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#D23F57',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderId: { fontWeight: '700', fontSize: 16, color: '#222' },
  source: { fontStyle: 'italic', fontSize: 14, color: '#777' },
  time: { fontSize: 14, color: '#555', marginBottom: 12, fontWeight: '600' },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  itemImage: { width: 70, height: 70, borderRadius: 12, marginRight: 14 },
  itemName: { fontSize: 17, fontWeight: '700', color: '#333' },
  qty: { fontSize: 14, color: '#888', marginTop: 4, fontWeight: '600' },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: { fontSize: 18, fontStyle: 'italic', color: '#999' },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D23F57',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  statusSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  statusChoice: {
    borderWidth: 1,
    borderColor: '#D23F57',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  statusChoiceSelected: { backgroundColor: '#D23F57' },
  statusChoiceText: { color: '#D23F57', fontWeight: '600' },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  confirmButton: { backgroundColor: '#D23F57', padding: 10, borderRadius: 10 },
  confirmText: { color: '#fff', fontWeight: 'bold' },
  cancelButton: { padding: 10 },
  cancelText: { color: '#888' },
  cancelOrderButton: {
    marginTop: 12,
    backgroundColor: '#FFDDE0',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelOrderText: {
    color: '#D23F57',
    fontWeight: 'bold',
  },
});
