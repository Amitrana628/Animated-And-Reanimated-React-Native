import { StyleSheet, Text, View, Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'


const Value = () => {
  const ValueXy = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  const LoopValue = useRef(new Animated.Value(0)).current;


  // For xy animation
  const startXYAnimation = () => {
    Animated.timing(ValueXy, {
      toValue: { x: 100, y: 300 },
      duration: 4000,
      useNativeDriver: true
    }).start()
  }

  // For Looping the animation
  const LoopingAnimation = ()=>{
    Animated.loop(
      Animated.timing(LoopValue,{
        toValue:120,
        duration:4000,
        useNativeDriver:true
      }),{iterations:4}
    ).start()
  }

  useEffect(() => {
    startXYAnimation();
    LoopingAnimation();
  }, [ValueXy])
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.Box, { transform: ValueXy.getTranslateTransform() }]}>
      </Animated.View>
      <Animated.View style={[styles.Box2,{transform:[{translateX:LoopValue}]}]}>
      </Animated.View>
    </View>
  )
}

export default Value

const styles = StyleSheet.create({
  Box: {
    width: 200,
    height: 200,
    backgroundColor: 'red',
    borderRadius: 30,
  
  },
  Box2:{
     width: 200,
    height: 200,
    backgroundColor: 'yellow',
    borderRadius: 30,
  },
  container: {
    marginVertical: 20,
   

    flex:1
  }
})