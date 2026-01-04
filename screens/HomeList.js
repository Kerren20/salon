import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebaseConfig';
import { useNavigation } from '@react-navigation/native';
import { collection, getDocs } from "firebase/firestore"; 
import {db} from "../services/firebaseConfig"

const HomeList = () => {  // Remove {navigation} from props
  const navigation = useNavigation();  // Use the hook consistently
  const username = 'Kerren';
  const [offers, setOffers] = useState([])
  const [services, setServices] = useState([])
  const [stylists, setStylists] = useState([])

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'offers'));
        const fetchedOffers = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOffers(fetchedOffers);
      } catch (error) {
        console.error('Error fetching offers:', error);
        setOffers([]); // Set empty array on error
      }
    };
  
    fetchOffers();
  }, []);
  
  useEffect(() => {
    const fetchOffers = async () => {
      const querySnapshot = await getDocs(collection(db, 'services'));
      const fetchedOffers = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setServices(fetchedOffers);
    };

    fetchOffers();
  }, []);

  useEffect(() => {
    const fetchOffers = async () => {
      const querySnapshot = await getDocs(collection(db, 'stylists'));
      const fetchedOffers = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setStylists(fetchedOffers);
    };

    fetchOffers();
  }, []);

  const renderOffer = ({ item }) => {
    return (
      <View style={styles.offerContainer}>
        <Image source={{ uri: item.image }} style={{
          width: 220,
          height: 150,
          borderRadius: 10,
          resizeMode: 'cover',
        }}
        />
        <Text style={{color:'#000'}}>{item.title}</Text>
      </View>
    );
  };

  const renderStylists = ({ item }) => {
    return (
      <TouchableOpacity style={{
        backgroundColor:'#fff',
        padding:10,
        borderRadius:10,
        marginRight:10,
        justifyContent:'center',
        alignItems:'center',
        marginBottom:10,
      }}
      // Make sure this matches the screen name in HomeScreen.js
      onPress={() => navigation.navigate('StylistsDetail', { stylistId: item.id })}
      >
        <Image source={{ uri: item.image }} style={{
          width: 150,
          height: 150,
          borderRadius: 75,
          resizeMode: 'contain',
        }}
        />
        <Text style={{color:'#000'}}>{item.name}</Text>
        <Text style={{color:'#000'}}>{item.description}</Text>
        
      </TouchableOpacity>
    )
  }
  
  return (
    <SafeAreaView style={{
      backgroundColor:'#F8C8DC',
      flex:1,
      padding:10,
    }}>
    <View style={{
      backgroundColor:'#FFD1DC',
      borderRadius:20,
    }}>
      <Text style={{
        fontSize:30,
        fontWeight:'bold',
        color:'black',
        textAlign:"left",
        fontStyle:'italic',
        marginTop:20,
        marginLeft:20,
      }}> Hello, {username}!</Text>
      <Text style={{
        fontSize:15,
        fontWeight:'bold',
        color:'#1A1A1A',
        textAlign:"left",
        fontStyle:'italic',
        marginTop:10,
        marginLeft:20,
      }}>Welcome to Kerren's Beauty Salon</Text>
      
      <Text style={{
        fontSize:15,
        fontWeight:'bold',
        color:'#1A1A1A',
        textAlign:'left',
        marginBottom:10,
        fontStyle:'italic',
        marginLeft:20,
      }}>Where Beauty meets Excellence</Text>
    </View>
    <View>
     <Text style={{
      fontSize:22,
      fontWeight:'bold',
      color:'black',
      textAlign:'left',
      marginBottom:10,
      fontStyle:'italic',
      marginTop:10,
      marginLeft:20,
     }}>
      Special For You
      </Text> 
      <FlatList
        data={offers}
        renderItem={renderOffer}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        horizontal
      />
    </View>
    <View>
      <Text style={{
        fontSize:22,
        fontWeight:'bold',
        color:'black',
        textAlign:'left',
        marginBottom:10,
        fontStyle:'italic',
        marginTop:20,
        marginLeft:20,
      }}>
        Popular Services
      </Text>
      <View style={styles.servicesContainer}>
        {['Braids', 'Massage', 'Facials', 'Waxing', 'Pedicure', 'Manicure', 'Wig Installation'].map(service => (
          <View key={service} style={styles.serviceBadge}>
            <Text style={styles.serviceText}>{service}</Text>
          </View>
        ))}
      </View>
        
    </View>
    <View>
      <Text style={{
        fontSize:22,
        fontWeight:'bold',
        color:'black',
        textAlign:'left',
        marginBottom:10,
        fontStyle:'italic',
        marginTop:10,
        marginLeft:20,
      }}>Hair Stylists</Text>

      <FlatList
        data={stylists}
        renderItem={renderStylists}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        horizontal
      />
    </View>
    </SafeAreaView>
    
    
  )
}

export default HomeList

const styles = StyleSheet.create({
  offerContainer: {
    marginRight: 10,
  },
  offerImage: {
    width: 200,
    height: 200,
    borderRadius: 10,
    
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 15,
    marginVertical: 10,
  },
  serviceBadge: {
    backgroundColor: '#FFD1DC',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  serviceText: {
    fontSize: 18,
    textAlign: 'center'
  },
})