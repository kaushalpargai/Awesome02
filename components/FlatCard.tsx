import { StyleSheet, Text, View, TextInput, Button, Animated, TouchableOpacity } from 'react-native'
import React, { useState, useRef, useEffect } from 'react'

export default function FlatCard() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loggedIn, setLoggedIn] = useState(false);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [score, setScore] = useState(0);
    const [target, setTarget] = useState(Math.floor(Math.random() * 10) + 1);
    const [guess, setGuess] = useState('');

    useEffect(() => {
        if (loggedIn) {
            fadeAnim.setValue(0);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }).start();
        }
    }, [loggedIn, fadeAnim]);

    const handleLogin = () => {
        setLoggedIn(true);
    };

    const handleBack = () => {
        setLoggedIn(false);
        setUsername('');
        setPassword('');
        setScore(0);
        setTarget(Math.floor(Math.random() * 10) + 1);
        setGuess('');
    };

    const handleGuess = () => {
        if (parseInt(guess) === target) {
            setScore(score + 1);
            setTarget(Math.floor(Math.random() * 10) + 1);
            setGuess('');
            alert('Correct! New number generated.');
        } else {
            alert('Try again!');
        }
    };

    if (loggedIn) {
        return (
            <View style={styles.card}>
                <Animated.Text style={[styles.headingText, { opacity: fadeAnim }]}>
                    Welcome {username}! Guess the number between 1 and 10.
                </Animated.Text>
                <Text style={styles.scoreText}>Score: {score}</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your guess"
                    value={guess}
                    onChangeText={setGuess}
                    keyboardType="numeric"
                />
                <Button title="Guess" onPress={handleGuess} />
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backButtonText}>Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.card}>
            <Text style={styles.headingText}>Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <Button title="Login" onPress={handleLogin} />
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center'
    },
    scoreText: {
        fontSize: 18,
        marginBottom: 12,
        textAlign: 'center'
    },
    card: {
        padding: 24,
        borderRadius: 8,
        backgroundColor: '#fff',
        margin: 16,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 }
    },
    input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 4,
        marginBottom: 12,
        paddingHorizontal: 8
    },
    backButton: {
        marginTop: 24,
        alignSelf: 'center',
        backgroundColor: '#007bff',
        paddingVertical: 8,
        paddingHorizontal: 24,
        borderRadius: 4,
    },
    backButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center'
    }
})