import { StatusBar } from 'expo-status-bar';
import { Easing, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import NoLibraray from './src/Animated/Basic';
import ValueXY from './src/Animated/Value';
import InterpolationAnimated from './src/Animated/Interpolation';
import AnimType from './src/Animated/AnimType';
import EasingAnimation from './src/Animated/EasingAnimarion';
import Event from './src/Animated/PanResponder/Event';
import Event2 from './src/Animated/PanResponder/Event2';
import CustomAnimatedCompo from './src/Animated/CustomAnimatedCompo';
import RnBaisc from './src/Reanimated/RnBaisc';
import AnimType1 from './src/Reanimated/AnimType1';
import NestingAnimation from './src/Reanimated/NestingAnimation';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Animation</Text>
     <NestingAnimation/>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    paddingHorizontal: 20,
    justifyContent: 'center',
    

  },
  text: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 20,
    textDecorationLine: 'underline',

  }
});
