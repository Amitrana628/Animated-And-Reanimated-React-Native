import React, { useRef } from "react";
import { View, Animated, PanResponder, StyleSheet, Text } from "react-native";

export default function App() {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onPanResponderMove: (event, gestureState) => {
        // Only allow horizontal movement
        pan.setValue({ x: gestureState.dx, y: 0 });
      },

      onPanResponderRelease: (event, gestureState) => {
        if (gestureState.dx > 120) {
          // Swipe right → remove
          Animated.timing(pan, {
            toValue: { x: 100, y: 0 },
            duration: 300,
            useNativeDriver: false,
          }).start();
        } else if (gestureState.dx < -120) {
          // Swipe left → remove
          Animated.timing(pan, {
            toValue: { x: -100, y: 0 },
            duration: 300,
            useNativeDriver: false,
          }).start();
        } else {
          // Not enough swipe → go back
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.card,
          {
            transform: [{ translateX: pan.x }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <Text style={styles.text}>Swipe me</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 250,
    height: 100,
    backgroundColor: "tomato",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontSize: 18,
  },
});