import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'

const NestingAnimation = () => {
    const redbox = useSharedValue(0);  //v
    const purplebox = useSharedValue(0);//v
    const redbox1 = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: redbox.value }] //c
        }
    })

    const purplebox1 = useAnimatedStyle(() => {
        return {
            transform: [{ translateX: purplebox.value }]//c
        }
    })

    const nestingFunction = () => {
        redbox.value = withTiming(100, { duration: 2000 }, (finished) => {
            if (finished) {
                purplebox.value = withTiming(100, { duration: 2000 });
            }
        });
    }
    useEffect(() => {
        nestingFunction()
    }, [])
    return (
        <View style={styles.container}>
            <Animated.View style={[styles.box1, redbox1]} />
            <Animated.View style={[styles.box2, purplebox1]} />
        </View>
    )
}

export default NestingAnimation

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    box1: {
        width: 100,
        height: 100,
        backgroundColor: 'red',
        borderRadius: 20,
        margin: 20
    },
    box2: {
        width: 100,
        height: 100,
        backgroundColor: '#e77df6ff',
        borderRadius: 20,
        margin: 20
    }
})