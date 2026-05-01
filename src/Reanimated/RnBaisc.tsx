import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

const RnBaisc = () => {
    const translatex = useSharedValue(0);
// This function will move the box horizontally
const moveBox = ()=>{
    translatex.value = withTiming(150,{duration:2000});
}

// Now lets connect the ui value to the styles
const animatedstyle = useAnimatedStyle(()=>{
    return{
        transform:[{translateX:translatex.value}]
    }
})
    return (
        <View >
            <Animated.View style={[styles.container,animatedstyle]}>
            </Animated.View>
            <TouchableOpacity onPress={moveBox}>
                <Text style={{color:'white'}}>Press me</Text>
            </TouchableOpacity>
        </View>
    )
}

export default RnBaisc

const styles = StyleSheet.create({
    container: {
        width: 100,
        height: 100,
        backgroundColor: 'gold',
        borderRadius: 20
    }
})