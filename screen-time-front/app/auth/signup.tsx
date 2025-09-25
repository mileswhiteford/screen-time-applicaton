import React, { useState } from 'react';
import { View, TouchableOpacity, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context"
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';

export default function SignUp() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const [username, setUsername] = useState('')

    const handleSignUp = async () => {
        try {
            const response = await fetch("http://localhost:3000/auth/register", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    email: email,
                    password: password,
                    name: name,
                    username: username
                })
            })
            const result = await response.json()
            console.log('API response: ', result)

            if (response.ok) {
                await SecureStore.setItemAsync('userToken', result.token)
                router.push("/UpdateMinutes")
            } else {
                alert(result.message || "Sign up failed")
            }
        } catch (error) {
            console.log(error)
            alert(`Sign Up Error\n${error}`)
        }
    }
    return (
        <SafeAreaView style={styles.container}>
        <TextInput 
            style={styles.inputBox}
            placeholder='Name'
            value={name}
            onChangeText={setName}
            autoCapitalize='none'
            autoCorrect={false}
        />
        <TextInput
            style={styles.inputBox}
            placeholder='email'
            value={email}
            onChangeText={setEmail}
            autoCapitalize='none'
            autoCorrect={false}
            keyboardType='email-address'
        />
        <TextInput 
            style={styles.inputBox}
            placeholder='username'
            value={username}
            onChangeText={setUsername}
            autoCapitalize='none'
            autoCorrect={false}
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
        <TouchableOpacity onPress={handleSignUp}>
            <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/auth/login')}>
            <Text style={styles.buttonText}>Back to Log In</Text>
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
