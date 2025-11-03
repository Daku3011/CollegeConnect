import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { AuthContext } from '@/constants/AuthContext';

export default function HomeScreen() {
  const router = useRouter();
  const { setUserToken } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 22, fontWeight: '600' }}>🎓 Welcome to CollegeConnect!</Text>
      <TouchableOpacity
        onPress={() => {
          setUserToken(null);
          router.replace('/(auth)/login');
        }}
        style={{ marginTop: 20 }}
      >
        <Text style={{ color: 'red', fontSize: 16 }}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}
