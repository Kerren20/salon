import React from 'react';
import { StyleSheet, View, Text, ImageBackground, TouchableOpacity } from 'react-native';
import {  useNavigation } from '@react-navigation/native';

export default function Welcome() {
  const navigation = useNavigation(); // Moved inside the component
  
  return (
    <ImageBackground
    source={require("../assets/salon.jpeg")}
    style={styles.mainContainer}
    imageStyle={{ opacity: 2 }}
    blurRadius={1}
    >
      <View style={styles.overlay} />
      <Text style={{
         fontSize:50,
         fontWeight:'bold',
         color:'white',
         marginBottom:20,
         textAlign:'center',
         marginBottom:30,
         fontStyle:'italic',
        }}>Welcome to Kerren's Beauty Salon!</Text>
        <Text style={{
          color: '#fff',
          fontWeight: 'bold',
          textAlign: 'center',
        }}>
          Let's get started
        </Text>
      <View style={{
        marginTop: 10,
      }}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          // In the TouchableOpacity for Register button
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  text: {
    color: '#fff',
    fontSize: 40,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  button: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    margin: 10,
    width: 250, // Fixed: removed quotes around number
    marginTop: 20,
  },
  buttonText: {
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
