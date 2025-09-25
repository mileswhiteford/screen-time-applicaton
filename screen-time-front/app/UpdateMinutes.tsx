import React, { useState, useEffect } from "react"
import { Keyboard, Text, TextInput, View, StyleSheet, TouchableOpacity} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import * as Localization from 'expo-localization'
import * as SecureStore from 'expo-secure-store';
import { router } from "expo-router";

export default function UpdateMinutes() {
    const [dailyMinutes, setDailyMinutes] = useState(0)
    const [totalMinutes, setTotalMinutes] = useState(0)
    const [avgMinutes, setAvgMinutes] = useState(0)
    const [userHours, setUserHours] = useState('')
    const [userMinutes, setUserMinutes] = useState('')
    const [lastSubmission, setLastSubmission] = useState(null)
    const[name, setName] = useState('')
    const[username, setUsername] = useState('')
    
    const getToken = async () => {
        return await SecureStore.getItemAsync('userToken')
    }

    useEffect(() => {
        fetchUserStats()
    }, [])

    const usertimezone = Localization.getCalendars?.()[0]?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    const usersDate = new Date().toLocaleDateString('en-CA', {timeZone: usertimezone})

    const handleLogOut = async () => {
        try {
            await SecureStore.deleteItemAsync('userToken')
            router.push('/auth/login')
        }
        catch (error) {
            console.error("Log Out error: ", error)
            alert("Error Logging Out")
            router.push('/auth/login')
        }
    }

    const submitMinutes = async (minutesToSubmit: number) => {
        const token = await getToken()
        const response = await fetch('http://localhost:3000/screen-minutes/minutes', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
            minutes: minutesToSubmit,
            timezone: usertimezone
        })
        })
        const result = await response.json()
        console.log('API response:', result)
        setDailyMinutes(minutesToSubmit)
        setUserHours('')
        setUserMinutes('')
        fetchUserStats()
    }
    const fetchUserStats = async () => {
        const token = await getToken()
        const response = await fetch(`http://localhost:3000/screen-minutes/stats/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
        const stats = await response.json()
        console.log('User Stats:\n', stats)
        setName(stats.name)
        setUsername(stats.username)
        setTotalMinutes(stats.totalMinutes)
        setAvgMinutes(stats.avgMinutes)
        setLastSubmission(stats.lastSubmissionDate)
        if (usersDate != stats.lastSubmissionDate) {
            setDailyMinutes(0)
        }
        else {
            setDailyMinutes(stats.dailyMinutes)
        }
    }

    const handleSubmit = () => {
        const hoursValue = parseInt(userHours)
        const minutesValue = parseInt(userMinutes)

        const isValid = (n: number) => {
            return (!isNaN(n) && Number.isInteger(n) && n >= 0)
        }

        const isValidHour = isValid(hoursValue) && hoursValue <= 24
        const isValidMinute = isValid(minutesValue) && minutesValue < 60

        if (!(isValidHour && isValidMinute)) {
            alert('Please enter a valid number.\n(Enter 0 if 0 hours or minutes)')
            Keyboard.dismiss()
            return
        }
        const numValue = (hoursValue * 60) + minutesValue
        
        if (numValue > 1440) { 
            alert('Screen Time cannot exceed over 24 hours ')
        }
        //Comment for testing
        else if (usersDate == lastSubmission) {
            alert("Screen Time stats have already been submitted today")
        }
        else {
            submitMinutes(numValue)
        }
        Keyboard.dismiss()
    }
    return(
        <SafeAreaView style={styles.screen}>
            <TouchableOpacity style={styles.logOut} onPress={handleLogOut}>
                <Text style={styles.logFont}>Log Out</Text>
            </TouchableOpacity>
            <View style={styles.centerContent}>
                <Text style={styles.medFont}>Hi <Text style={{ fontWeight: "bold" }}>{name}</Text>, enter your screen time:
                </Text>
                    <View style = {{flexDirection:"row", gap:10}}>
                        <TextInput style={styles.largeFont}
                            placeholder="0"
                            value={userHours}
                            onChangeText={setUserHours}
                            keyboardType="numeric"
                        />
                        <Text style={styles.largeFont}>Hours</Text>
                        <TextInput style={styles.largeFont}
                            placeholder="0"
                            value={userMinutes}
                            onChangeText={setUserMinutes}
                            keyboardType="numeric"
                        />
                        <Text style={styles.largeFont}>Minutes</Text>
                    </View>
                    <TouchableOpacity onPressOut={handleSubmit} style={styles.largeFont}>
                       <Text style={styles.submitFont}>Submit Screen Time</Text>
                    </TouchableOpacity>
            </View>
            <View style={styles.statsSection}>
                <Text style={styles.smlFont}>Yesterday's Screen Time: {dailyMinutes} minutes</Text>
                <Text style={styles.smlFont}>Total Screen Time: {totalMinutes} minutes</Text>
                <Text style={styles.smlFont}>Average Screen Time: {avgMinutes} minutes</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
    },
    logOut: {
        position: 'absolute',
        top: 50,
        right: 20,
        padding: 10,
        borderRadius: 5,
        zIndex: 1,
    },
    centerContent: {
        flex: 1,                    // Takes 2/3 of remaining space
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 10,
        marginBottom: 30
    },
    statsSection: {
        flex: 1,                    
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: 10,
    },
    title: {
        position: 'absolute',
        paddingTop: 250,
        alignItems: 'center',
        justifyContent: 'flex-start',
        zIndex: 1
    },
    logFont: {
        fontSize: 16,
        color: '#19749e',
        fontWeight: 500
    },
    smlFont: {
        fontSize: 15,
        marginBottom: 10
    },
    submitFont: {
        fontSize: 20,
        fontWeight: 'medium',
        color: '#19749e'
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
    button: {
        fontSize: 20,
        marginBottom:10,
        fontWeight: 'bold',
        color: "blue"
    }
})