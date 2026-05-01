import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native'
import React, { useRef } from 'react'




const Event = () => {
  const pan = useRef(new Animated.ValueXY()).current;
  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder:()=>true,
    onPanResponderMove:(event,gestureState)=>{
      pan.setValue({
        x:gestureState.dx,
        y:gestureState.dy
      })
    },
    onPanResponderRelease:()=>{
      Animated.spring(pan,{
        toValue:{x:0,y:0},
        useNativeDriver:false
      }).start()
    }
  })).current
  return (
    <View style={{justifyContent:'center',alignItems:'center',flex:1}}>
      <Animated.View style={[styles.box,{transform:[{translateX:pan.x},{translateY:pan.y}]}]} {...panResponder.panHandlers}>

      </Animated.View>
    </View>
  )
}

export default Event

const styles = StyleSheet.create({
  box:{
    width:100,
    height:100,
    backgroundColor:'gold',
    borderRadius:13
  }
})