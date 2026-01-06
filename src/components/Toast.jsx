import React, { useEffect, useRef } from 'react';
import { Text, Animated, StyleSheet } from 'react-native';

const Toast = ({ type = 'info', message, onDismiss }) => {
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        if (onDismiss) onDismiss();
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, onDismiss]);

  const bgColor = {
    success: '#4BB543',
    error: '#FF3B30',
    info: '#007AFF',
  }[type];

  return (
    <Animated.View style={[styles.toast, { backgroundColor: bgColor, opacity: fadeAnim }]}>
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

export default Toast;

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    top: 5,
    left: 20,
    right: 20,
    padding: 12,
    borderRadius: 6,
    zIndex: 999,
  },
  toastText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
