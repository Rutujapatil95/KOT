import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const SplashScreen = () => {
  const navigation = useNavigation();

  // Animated values
  const cakePosition = useRef(new Animated.Value(-200)).current;
  const nameOpacity = useRef(new Animated.Value(0)).current;
  const sloganOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animate cake moving in
    Animated.sequence([
      Animated.timing(cakePosition, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(nameOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(sloganOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate after 5 seconds
    const timeout = setTimeout(() => {
      navigation.replace('NameEntryScreen'); 
    }, 5000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('../Images/cakejii.jpg')}
        style={[
          styles.cake,
          {
            transform: [{ translateY: cakePosition }],
          },
        ]}
        resizeMode="contain"
      />
      <Animated.Text style={[styles.appName, { opacity: nameOpacity }]}>
        Sweet Delights
      </Animated.Text>
      <Animated.Text style={[styles.slogan, { opacity: sloganOpacity }]}>
        Making Every Celebration Sweeter!
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EBE1E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cake: {
    width: width * 0.5,
    height: height * 0.3,
    marginBottom: 20,
  },
  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ff4081',
    marginTop: 10,
  },
  slogan: {
    fontSize: 16,
    color: '#555',
    marginTop: 8,
    fontStyle: 'italic',
  },
});

export default SplashScreen;
