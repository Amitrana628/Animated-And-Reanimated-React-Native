import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef } from 'react'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);
const CustomAnimatedCompo = () => {
    const buttonmove = useRef(new Animated.Value(1)).current;
    const onpressin = ()=>{
        Animated.timing(buttonmove,{
            useNativeDriver:true,
            toValue:1.5,
            duration:150
        }).start()
    }
    const onpressout = ()=>{
        Animated.timing(buttonmove,{
            useNativeDriver:true,
            duration:150,
            toValue:1
        }).start()
    }
    
  return (
    <View style={{flex:1,justifyContent:'center'}}>
      <AnimatedTouchableOpacity style={[styles.button,{transform:[{scale:buttonmove}]}]} activeOpacity={0.5} onPressIn={onpressin} onPressOut={onpressout} >
        <Text style={{letterSpacing:1,fontSize:15,color:"#000000"}}>Press Me</Text>
      </AnimatedTouchableOpacity>
    </View>
  )
}

export default CustomAnimatedCompo

const styles = StyleSheet.create({
    button:{
        width:"100%",
        backgroundColor:'yellow',
        padding:20,
        borderRadius:12,
        marginTop:30
    }
})