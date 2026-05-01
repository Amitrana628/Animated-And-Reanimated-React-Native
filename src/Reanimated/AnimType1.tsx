import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withDecay, withSpring } from 'react-native-reanimated'

const AnimType1 = () => {
  const spring = useSharedValue(0); //v
  const decay = useSharedValue(0);

  const animatedStylesSpring = useAnimatedStyle(() => { //c
    return {
      transform: [{ translateX: spring.value }]
    }
  })
  const animatedstyledecay = useAnimatedStyle(()=>{  //c
    return{
      transform:[{translateY:decay.value}]
    }
  })

  const decayboxvertically = ()=>{ //f
    decay.value = withDecay({velocity:167,deceleration:0.998,clamp:[0,100]})
  }
  const springBoxHorizonatally = () => { //f
    spring.value = withSpring(100, { damping: 20, stiffness: 150 }); // range stifness = 120-250 ,damping 12-25
  }
  useEffect(() => {
    springBoxHorizonatally();
    decayboxvertically();
  }, [])
  return (
   
<View style={{flex:1,justifyContent:'center',alignItems:'center'}}>


      <Animated.View style={[{ width: 100, height: 100, borderRadius: 20, backgroundColor: 'red' }, animatedStylesSpring]}>
      </Animated.View>
      <Animated.View style={[{ width: 100, height: 100, borderRadius: 20, backgroundColor: 'gold' },animatedstyledecay]}>
      </Animated.View>
  </View>
  )
}

export default AnimType1

const styles = StyleSheet.create({})