import React, { useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import AppBar from '../../components/AppBar';
import { useFirebaseAuth } from '../../context/FirebaseAuthContext';

const LoginScreen = () => {
  const { signIn, signUp } = useFirebaseAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const handleAuthCall = async (action) => {
    if (!email || !password) {
      Alert.alert('Missing information', 'Please enter both email and password.');
      return;
    }

    try {
      setBusy(true);
      if (action === 'login') {
        await signIn(email, password);
      } else {
        await signUp(email, password);
        Alert.alert('Account created', 'You can now sign in with your new credentials.');
      }
    } catch (error) {
      console.error('Auth error', error);
      Alert.alert('Authentication error', error.message ?? 'Unable to authenticate');
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppBar title="TP8 Authentication" subtitle="Firebase email/password" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Sign in to manage Firestore tasks</Text>
        <TextInput
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
        <View style={styles.buttons}>
          <Button title={busy ? 'Please wait…' : 'Login'} onPress={() => handleAuthCall('login')} disabled={busy} />
          <Button title={busy ? 'Please wait…' : 'Register'} onPress={() => handleAuthCall('register')} disabled={busy} />
        </View>
        <Text style={styles.hint}>
          Google sign-in is disabled in this project because the required redirect URIs are not configured for
          the Expo web client. Use the email/password flow demonstrated above.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 24,
    gap: 16,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#f8fafc',
  },
  input: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    color: '#e2e8f0',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#334155',
  },
  dividerText: {
    color: '#94a3b8',
  },
  hint: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 12,
  },
});

export default LoginScreen;
