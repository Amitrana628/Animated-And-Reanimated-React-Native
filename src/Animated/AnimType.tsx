import { Animated, SafeAreaView, StyleSheet, Text, useAnimatedValue, View } from 'react-native'
import React, { useEffect } from 'react'


const AnimType = () => {
    const decay = useAnimatedValue(0);
    const spring = useAnimatedValue(0);
    const decayf = () => {
        Animated.decay(decay, {
            velocity: 1,
            deceleration: 0.997,
            useNativeDriver: true
        }).start()
    }
    const startSpring = () => {
        Animated.spring(spring, {
            toValue: 12,
            tension: 150,
            friction: 2,
            useNativeDriver: true,

        }).start();
    }
    useEffect(() => {
        startSpring();
        decayf()
    }, [])
    return (
        <SafeAreaView style={styles.container}>
            <Animated.View style={[styles.box1, { transform: [{ translateX: decay }] }]} />
            <Animated.View style={[styles.box2, { transform: [{ translateX: spring }] }]} />
            <Animated.View style={styles.box3} />
        </SafeAreaView>
    )
}

export default AnimType

const styles = StyleSheet.create({
    container: {

        backgroundColor: '#000000',
        flex: 1

    },
    box1: {
        width: 100,
        height: 100,
        backgroundColor: 'orange',
        marginTop: 10,
        borderRadius: 10
    },
    box2: {
        width: 100,
        height: 100,
        backgroundColor: 'white',
        marginTop: 10,
        borderRadius: 10
    },
    box3: {
        width: 100,
        height: 100,
        backgroundColor: 'green',
        marginTop: 10,
        borderRadius: 10
    }
})