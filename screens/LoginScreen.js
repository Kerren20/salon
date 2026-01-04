import { ImageBackground, KeyboardAvoidingView, StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert, SafeAreaView } from 'react-native'
import React, { useState } from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import {auth} from '../services/firebaseConfig'

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigation = useNavigation();
  
  const handleLogin = async () => {
    // Reset error state
    setError('');
    
    // Validate inputs
    if (!email || !password) {
      setError('Please enter both email and password');
      Alert.alert('Login Error', 'Please enter both email and password');
      return;
    }
    
    // Set loading state
    setIsLoading(true);
    
    try {
      // Attempt to sign in
      await signInWithEmailAndPassword(auth, email, password);
      // No need to navigate manually - App.js will handle this with the auth state listener
      // The auth state listener in App.js will detect the login and switch to AppNavigator
    } catch (error) {
      // Handle specific error codes
      let errorMessage = 'An error occurred during login';
      
      switch(error.code) {
        case 'auth/invalid-email':
          errorMessage = 'The email address is not valid';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This user account has been disabled';
          break;
        case 'auth/user-not-found':
          errorMessage = 'No user found with this email';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password';
          break;
        default:
          errorMessage = error.message;
      }
      
      setError(errorMessage);
      Alert.alert('Login Error', errorMessage);
    } finally {
      // Reset loading state
      setIsLoading(false);
    }
  }
  
  return (
    <ImageBackground
    source={require("../assets/salon.jpeg")}
    style={styles.mainContainer}
    imageStyle={{ opacity: 2 }}
    blurRadius={1}
    >
     
      <View style={{
        marginBottom:20,
        alignItems:'center',
        justifyContent:'center',
      }}>
        <Text style={{
         fontSize:50,
         fontWeight:'bold',
         color:'white',
         marginBottom:20,
         textAlign:'center',
         marginBottom:30,
         fontStyle:'italic',
        }}>WELCOME BACK!</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={text => setEmail(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={text => setPassword(text)}
          />
        
        {/* Display error message if any */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
      <View style={{
        marginTop:20,
        alignItems:'center',
        justifyContent:'center',
        marginBottom:50,
      }}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#000" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>
        <Text>don't have an account?{' '}
          <Text style={{
            color:'#00BFFF',
            fontWeight:'700',
            fontSize:20,
                }}
            onPress={() => navigation.navigate('Register')}
          >
            Register
          </Text>
        </Text>
      </View>
      </ImageBackground>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  mainContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    width:'100%',
    height:'100%',
  },
  input:{
    backgroundColor:'#fff',
    paddingHorizontal:15,
    paddingVertical:10,
    borderRadius:10,
    marginTop:5,
    width:300,
    margin:10,
  }, 
  button:{
    backgroundColor:'#000',
    width:'200',
    padding:15,
    borderRadius:10,
    alignItems:'center',
    borderRadius:10,
    alignItems:'center',
    marginBottom:20,
  },
  buttonText:{
    color:'#fff',
    fontWeight:'700',
    fontSize:16,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
  
  // Make sure these styles exist
  mainContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    width:'100%',
    height:'100%',
  },
  input: {
    width: 300,
    height: 40,
    margin: 12,
    borderRadius:10,
    borderWidth: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    margin: 10,
    width: 250,
    marginTop: 20,
    alignItems:'center',
    justifyContent:'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center'
  },
})