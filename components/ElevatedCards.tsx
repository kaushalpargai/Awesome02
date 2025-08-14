import { ScrollView, StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

export default function ElevatedCards() {
    return (
        <View>
            <Text style={styles.headingText}>ElevatedCards</Text>
            <ScrollView horizontal={true} style={styles.container}>
                <View style={[styles.card, styles.cardElevated]}>
                    <Image
            source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
            style={styles.cardImage}
        />

                    <Text>Tap</Text>
                </View>,
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>ME</Text>
                </View>,
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>To</Text>
                </View>,
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>Scroll</Text>
                </View>,
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>More...</Text>
                </View>,
                <View style={[styles.card, styles.cardElevated]}>
                    <Text>😊</Text>
                </View>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 8
    },
    card: {
        flex: 1,
        alignItems: 'center',
        justifyContent:'center',
        width: 100,
        height: 100,
        margin:8,
        borderRadius:4
    },
     cardImage: {
        width: 50,
        height: 50,
        marginBottom: 8,
        borderRadius: 4,
    },
    cardElevated: {
        backgroundColor: '#CAD5E2',
        // elevation: 44
        // shadowOffset:{
        //     width:11,
        //     height:11,
        // },
        // shadowColor:'#EF5354'
    },
    container: {
        padding: 8
    }
})