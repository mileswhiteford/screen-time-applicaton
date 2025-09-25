import { useEffect } from 'react';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { View, Text } from 'react-native';

export default function Index() {
  useEffect(() => {
    checkAuthAndNavigate();
  }, []);

  const checkAuthAndNavigate = async () => {
    try {
        // await SecureStore.deleteItemAsync('userToken')
        const token = await SecureStore.getItemAsync('userToken')
        
        if (token) {
            router.replace('/UpdateMinutes')
        } 
        else {
            router.replace('/auth/login');
        }
        } catch (error) {
        router.replace('/auth/login');
        }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
    </View>
  )
}