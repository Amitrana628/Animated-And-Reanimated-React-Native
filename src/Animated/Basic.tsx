import { StyleSheet, Text, View, Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'


const Basic = () => {
  const position = useRef(new Animated.Value(0)).current

  const Box = () => {
    Animated.timing(position, {
      toValue: 200,
      duration: 3000,
      useNativeDriver: false
    }).start(()=>{
      Animated.timing(position,{
        toValue:0,
        duration:3000,
        useNativeDriver:false
      }).start()
    })
  }

  useEffect(() => {
    Box()
  }, [])
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.Box, { marginLeft: position }]}>
      </Animated.View>
    </View>
  )
}

export default Basic

const styles = StyleSheet.create({
  Box: {
    width: 200,
    height: 200,
    backgroundColor: 'yellow',
    borderRadius: 30,

  },
  container: {
    marginVertical: 20
  }
})