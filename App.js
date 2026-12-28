import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  FlatList,
  Switch,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// 1. LOGIN SCREEN (Scenario 9: Mind Free)
function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing Input', 'Enter your email and password.');
      return;
    }
    navigation.navigate('Home', { user: email.trim() });
  };

  return (
    <View style={styles.box}>
      <Text style={styles.brand}>Mind Free</Text>
      <Text style={styles.subtitle}>Mental Wellness & Lifestyle Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Button title="Login to Mind Free" onPress={handleLogin} />
      <View style={styles.gap} />
      <Button title="Create New Account" onPress={() => navigation.navigate('Signup')} />
    </View>
  );
}

// 2. SIGNUP SCREEN (Scenario 9: Mind Free)
function SignupScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState('');

  const handleSignup = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing Input', 'Fill Name, Email, and Password.');
      return;
    }
    Alert.alert('Welcome', 'Mind Free account created.');
    navigation.navigate('Home', { user: name.trim(), goal: goal.trim() });
  };

  return (
    <View style={styles.box}>
      <Text style={styles.brand}>Mind Free</Text>
      <Text style={styles.subtitle}>Sign Up for Daily Wellness</Text>

      <TextInput style={styles.input} placeholder="Full Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email address" value={email} onChangeText={setEmail} />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Wellness goal (e.g. Better sleep, Less stress)"
        value={goal}
        onChangeText={setGoal}
      />

      <Button title="Sign Up" onPress={handleSignup} />
      <View style={styles.gap} />
      <Button title="Back to Login" onPress={() => navigation.navigate('Login')} />
    </View>
  );
}

// 3. HOME SCREEN (6 major components: ScrollView, TextInput, Button, ActivityIndicator, Switch, FlatList)
function HomeScreen({ route, navigation }) {
  const user = route?.params?.user || 'Member';
  const goal = route?.params?.goal || 'Stress relief & calm routine';

  const [moodNote, setMoodNote] = useState('');
  const [mindfulReminder, setMindfulReminder] = useState(true);
  const [saving, setSaving] = useState(false);

  const activities = [
    { id: '1', title: '4-7-8 Calm Breathing', time: '5 min' },
    { id: '2', title: 'Gratitude Journal Entry', time: '3 min' },
    { id: '3', title: 'Evening Digital Detox', time: '30 min' },
  ];

  const saveCheckIn = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      Alert.alert('Check-In Saved', moodNote.trim() || 'Daily wellness log updated.');
      setMoodNote('');
    }, 700);
  };

  return (
    <ScrollView style={styles.box}>
      <Text style={styles.brand}>Hi, {user}</Text>
      <Text style={styles.subtitle}>Focus: {goal}</Text>

      <TextInput
        style={styles.input}
        placeholder="How is your stress/mood today?"
        value={moodNote}
        onChangeText={setMoodNote}
      />

      {saving ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Save Mood Check-In" onPress={saveCheckIn} />
      )}

      <View style={styles.row}>
        <Text style={styles.label}>Nightly Calm Reminder</Text>
        <Switch value={mindfulReminder} onValueChange={setMindfulReminder} />
      </View>

      <Text style={styles.section}>Recommended Wellness Activities</Text>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            • {item.title} ({item.time})
          </Text>
        )}
      />

      <View style={styles.gap} />
      <Button title="Logout" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}

// NAVIGATION SETUP
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Mind Free - Login' }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Mind Free - Signup' }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Mind Free - Home' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, padding: 20, backgroundColor: '#f3f7f6' },
  brand: { fontSize: 24, fontWeight: 'bold', color: '#1e3a3a', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#4f6767', marginBottom: 16 },
  section: { fontSize: 16, fontWeight: 'bold', marginTop: 18, marginBottom: 8, color: '#1e3a3a' },
  label: { fontSize: 15, color: '#1e3a3a' },
  input: {
    borderWidth: 1,
    borderColor: '#99aaaa',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#ffffff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 8,
  },
  item: { paddingVertical: 6, fontSize: 14, color: '#222222' },
  gap: { height: 10 },
});