import { StyleSheet, View, Text, ImageBackground, TouchableOpacity, TextInput } from 'react-native';
import React ,{useState}from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {auth} from'../services/firebaseConfig';
import { useNavigation } from '@react-navigation/native';
import { createUserWithEmailAndPassword,updateProfile } from 'firebase/auth';
import { Alert } from 'react-native';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setpassword] = useState('');
  const [confirmPassword, setconfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] = useState(false);
  const navigation = useNavigation();

  const handleRegister = async () => {
    setIsLoading(true);
    setError('');

    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }
    try {
      // Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      // Update user profile with display name
      await updateProfile(auth.currentUser,{
        displayName: username,
      });
      // Navigate to AppNavigator after successful registration
      navigation.navigate('AppNavigator');
      
    } catch (err) {
      setError(err.message);
      Alert.alert('Registration Error', err.message);
    } finally {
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
    alignItems:'center',
    justifyContent:'center',
    marginTop:200,
    flex:1,
   }}>
    
    <View>
        <Text style={{
          fontSize:50,
          fontWeight:'bold',
          color:'white',
          marginBottom:20,
          textAlign:'center',
          marginBottom:30,
          fontStyle:'italic',
        }}>Welcome to Kerren's Beauty Salon</Text>
      </View>

      <View style={styles.inputContainer}>
        <Text style={{
          fontSize:30,
          fontWeight:'bold',
          color:'white',
          marginBottom:20,
          textAlign:'center',
          fontStyle:'italic',
        }}>Please Register</Text>
      </View>
<KeyboardAwareScrollView
 contentContainerStyle={styles.container}
 enableOnAndroid={true}
 extraScrollHeight={20}
>
   <TextInput
          style={styles.input}
          placeholder="User Name"
          value={username}
          onChangeText={setUsername}
          keyboardType="default"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
    <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setpassword}
          keyboardType="visible-password"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setconfirmPassword}
          keyboardType="visible-password"
          autoCapitalize="none"
          
        />
        
        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          >
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
          <Text>Already have an account?{' '}
          <Text style={{
            color:'#00BFFF',
            fontWeight:'700',
            fontSize:20,
                }}
            onPress={() => navigation.navigate('Login')}
          >
            Login
          </Text>
        </Text>
    </KeyboardAwareScrollView>
   </View>
  </ImageBackground>
  )
}
const styles = StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      height: '100%',
    },
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        
      },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.1)',
    },
    text: {
      color: '#A9A9A9',
      fontSize: 40,
      fontWeight: 'bold',
      textAlign: 'center',
      fontStyle:'italic'
    },
    button: {
      backgroundColor: '#fff',
      padding: 10,
      borderRadius: 10,
      margin: 10,
      width: 250, // Fixed: removed quotes around number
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
    input: {
      width: 300,
      height: 40,
      margin: 12,
      borderRadius:10,
      borderWidth: 1,
      padding: 10,
      backgroundColor: '#fff',
    }

  });