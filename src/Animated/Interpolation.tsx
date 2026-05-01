import React, { useRef } from 'react';
import { Animated, View, Button, StyleSheet } from 'react-native';

const InterpolationAnimated = () => {
  const anim = useRef(new Animated.Value(0)).current;

  const startAnimation = () => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: false, // needed for color
    }).start();
  };

  // 📍 Move left → right
  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 300],
  });

  // 🌫 Fade in → fade out
  const opacity = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 1, 0],
  });

  // 🔍 Grow → shrink
  const scale = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.5, 0.8],
  });

  // 🎨 Color change
  const backgroundColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['red', 'blue'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            transform: [{ translateX }, { scale }],
            opacity,
            backgroundColor,
          },
        ]}
      />

      <Button title="Start Animation" onPress={startAnimation} />
    </View>
  );
};

export default InterpolationAnimated;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  box: {
    width: 100,
    height: 100,
    marginLeft: 20,
  },
});