import React, { useState } from 'react';
import { View, TouchableOpacity, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context"
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';

export default function Login() {
    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = async () => {
        try{
            const response = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                identifier: identifier,
                password: password
            })
        })
        const result = await response.json()
        console.log('API response:', result)

        if (response.ok) {
            await SecureStore.setItemAsync('userToken', result.token)
            router.push("/UpdateMinutes")
        }
        else {
            throw new Error(result.message || "Login Failed")
        }
        } catch (error) {
            console.log(error)
            alert('Incorrect email or password\nPlease try again')
        } 
    }

    return (
        <SafeAreaView style={styles.container}>
            <TextInput 
                style={styles.inputBox}
                placeholder='email or username'
                value={identifier}
                onChangeText={setIdentifier}
                autoCapitalize='none'
                autoCorrect={false}
                keyboardType='email-address'
            />
            <TextInput 
                secureTextEntry={true} 
                style={styles.inputBox}
                placeholder='password'
                value={password}
                onChangeText={setPassword}
                autoCapitalize='none'
                autoCorrect={false}
            />
            <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.buttonText}>Log In</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/auth/signup')}>
                <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    inputBox: {
        height: 44,
        width: '70%',
        borderWidth: 1,
        borderRadius: 4,
        padding: 10,
        marginBottom: 20,
        backgroundColor: 'white'
    },
    smlFont: {
        fontSize: 15,
        marginBottom: 10
    },
    medFont: {
        fontSize: 20,
        marginBottom: 10,
        fontWeight: 'medium'
    },
    largeFont: {
        fontSize: 20,
        marginBottom:10,
        fontWeight: 'bold'
    },
    buttonText: {
        fontSize: 20,
        marginBottom:10,
        fontWeight: 'bold',
        color: '#2186b5'
    }
})