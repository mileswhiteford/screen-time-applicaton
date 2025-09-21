import React, { useState, useEffect } from "react"
import { Keyboard, TouchableOpacity, Text, TextInput} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import * as Localization from 'expo-localization'

export default function UpdateMinutes() {
    const [dailyMinutes, setDailyMinutes] = useState(0)
    const [totalMinutes, setTotalMinutes] = useState(0)
    const [avgMinutes, setAvgMinutes] = useState(0)
    const [userInput, setUserInput] = useState('')
    const [lastSubmission, setLastSubmission] = useState(null)
    const userId = "123e4567-e89b-12d3-a456-426614174000"

    useEffect(() => {
        fetchUserStats()
    }, [])

    const usertimezone = Localization.getCalendars?.()[0]?.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
    const usersDate = new Date().toLocaleDateString('en-CA', {timeZone: usertimezone})

    const submitMinutes = async (minutesToSubmit: number) => {
        const response = await fetch('http://localhost:3000/screen-minutes/minutes', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            minutes: minutesToSubmit,
            userId: userId,
            timezone: usertimezone
        })
        });
        const result = await response.json()
        console.log('API response:', result)
        setDailyMinutes(minutesToSubmit)
        setUserInput('')
        fetchUserStats()
    }
    const fetchUserStats = async () => {
        const response = await fetch(`http://localhost:3000/screen-minutes/stats/${userId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        })
        const stats = await response.json()
        console.log('User Stats:\n', stats)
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
        const numValue = parseInt(userInput)
        if (isNaN(numValue)) {
            alert('Please enter a valid number')
        }
        // Screen Time cannot exceed 24hrs / 1440 minutes
        else if (numValue > 1440) { 
            alert('Screen Time cannot be over 24 hours ')
        }
        else if (usersDate == lastSubmission) {
            alert("Screen Time stats have already been submitted today")
        }
        else {
            submitMinutes(numValue)
            Keyboard.dismiss()
        }
    }
    return(
        <SafeAreaView>
            <Text>Yesterday's Screen Time: {dailyMinutes} </Text>
            <Text>Total Screen Time: {totalMinutes} </Text>
            <Text>Average Screen Time: {avgMinutes}</Text>
            <TextInput 
            placeholder=" What was your total screentime today?"
            value={userInput}
            onChangeText={setUserInput}
            onEndEditing={handleSubmit}
            keyboardType="numeric"
            />
        </SafeAreaView>
    )

}