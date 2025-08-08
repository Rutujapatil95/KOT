// screens/SingleOrderDetailScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ImageViewer from 'react-native-image-zoom-viewer';

const { width } = Dimensions.get('window');

export default function SingleOrderDetailScreen({ route, navigation }) {
  const { order } = route.params;
  const [zoomVisible, setZoomVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleMarkAsReady = async () => {
    try {
      const completedOrder = { ...order, completedAt: new Date().toISOString() };
      const existing = await AsyncStorage.getItem('completedOrders');
      const orders = existing ? JSON.parse(existing) : [];
      orders.push(completedOrder);
      await AsyncStorage.setItem('completedOrders', JSON.stringify(orders));
      navigation.navigate('CompletedOrdersScreen');
    } catch (err) {
      Alert.alert('Error', 'Failed to mark order as ready.');
    }
  };

  // Fix: For local images, don't include `url`. Just pass image as props.source
  const openZoom = (image) => {
    setSelectedImage([{ props: { source: image } }]);
    setZoomVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order Details - {order.id}</Text>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.section}>
          <Text style={styles.label}>Order Source:</Text>
          <Text style={styles.value}>{order.orderSource}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Order Time:</Text>
          <Text style={styles.value}>{order.time}</Text>
        </View>

        {order.table && (
          <View style={styles.section}>
            <Text style={styles.label}>Table Number:</Text>
            <Text style={styles.value}>{order.table}</Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.label, { marginBottom: 12 }]}>Items:</Text>
          {order.items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <TouchableOpacity onPress={() => openZoom(item.image)}>
                <Image source={item.image} style={styles.itemImage} />
              </TouchableOpacity>
              <View style={{ flex: 1, paddingLeft: 10 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.qty}>Qty: {item.qty}</Text>
                {item.ingredients && (
                  <Text style={styles.note}>Ingredients: {item.ingredients}</Text>
                )}
                {item.allergies && (
                  <Text style={styles.note}>Allergies: {item.allergies}</Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {order.specialInstructions && (
          <View style={styles.section}>
            <Text style={styles.label}>Special Instructions:</Text>
            <Text style={styles.value}>{order.specialInstructions}</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.readyButton} onPress={handleMarkAsReady}>
          <Text style={styles.readyButtonText}>Mark as Ready</Text>
        </TouchableOpacity>
      </View>

      {/* Zoom Modal */}
      <Modal
        visible={zoomVisible}
        transparent={true}
        onRequestClose={() => setZoomVisible(false)}
        animationType="fade"
      >
        <View style={{ flex: 1, backgroundColor: 'black' }}>
          <ImageViewer
            imageUrls={selectedImage}
            enableSwipeDown
            onSwipeDown={() => setZoomVisible(false)}
            onCancel={() => setZoomVisible(false)}
            backgroundColor="black"
          />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF7F0', paddingTop: 40, paddingHorizontal: 16 },
  header: { fontSize: 26, fontWeight: 'bold', color: '#D23F57', marginBottom: 20 },
  section: { marginBottom: 20 },
  label: { fontWeight: '700', fontSize: 18, color: '#333' },
  value: { fontSize: 16, color: '#555', marginTop: 4 },
  itemRow: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 12,
    shadowColor: '#D23F57',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  itemImage: {
    width: 70,
    height: 70,
    borderRadius: 12,
  },
  itemName: { fontSize: 17, fontWeight: '700', color: '#333' },
  qty: { fontSize: 14, color: '#888', marginTop: 4, fontWeight: '600' },
  note: { fontSize: 13, color: '#aa5555', marginTop: 3, fontStyle: 'italic' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#eee',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  backButtonText: { color: '#333', fontWeight: '700', fontSize: 16 },
  readyButton: {
    backgroundColor: '#D23F57',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  readyButtonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
