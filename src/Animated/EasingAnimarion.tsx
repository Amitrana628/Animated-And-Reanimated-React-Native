import { Animated, Easing, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef } from 'react'

const EasingAnimation = () => {
  const Easingnumber = useRef(new Animated.Value(0)).current;
  const startAnimation = ()=>{
    Animated.timing(Easingnumber,{
      easing:Easing.ease,
      useNativeDriver:true,
      duration:3000,
      toValue:100
    }).start()
  }

  const translatex = Easingnumber.interpolate({
    inputRange:[0,100],
    outputRange:[0,100]
  })
  useEffect(()=>{
startAnimation();
  },[])
  return (
    <View>
      <Animated.View style={[styles.container,{transform:[{translateX:translatex}]}]}> 

      </Animated.View>
    </View>
  )
}

export default EasingAnimation

const styles = StyleSheet.create({
  container:{
    width:100,
    height:100,
    borderRadius:23,
    backgroundColor:'yellow',
   
  }
})