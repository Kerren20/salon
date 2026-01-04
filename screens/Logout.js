import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, useColorScheme, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileScreen = ({ navigation }) => {
  const colorScheme = useColorScheme();

  const isDarkMode = colorScheme === 'dark';

  // Dummy user data
  const user = {
    name: 'Afia Rentle',
    email: 'grace@example.com',
    phone: '0200208517',
    profilePic: 'https://i.pravatar.cc/150?img=12', // placeholder image
  };

  const appointments = [
    { id: 1, service: 'Hair Styling', date: '2025-06-02', time: '2:00 PM' },
    { id: 2, service: 'Facial', date: '2025-06-10', time: '12:00 PM' },
  ];

  return (
    <SafeAreaView style={[styles.container, isDarkMode && styles.containerDark]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: user.profilePic }} style={styles.profileImage} />

        <Text style={[styles.name, isDarkMode && styles.textDark]}>{user.name}</Text>
        <Text style={[styles.info, isDarkMode && styles.textDark]}>{user.email}</Text>
        <Text style={[styles.info, isDarkMode && styles.textDark]}>{user.phone}</Text>

        <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('EditProfile')}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>

        <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>Upcoming Appointments</Text>
        {appointments.map((item) => (
          <View key={item.id} style={styles.appointmentCard}>
            <Text style={styles.appointmentText}>{item.service}</Text>
            <Text style={styles.appointmentText}>{item.date} at {item.time}</Text>
          </View>
        ))}

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutButtonText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdf1f4',
  },
  containerDark: {
    backgroundColor: '#1c1c1e',
  },
  content: {
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#ff6b6b',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  info: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  textDark: {
    color: '#fff',
  },
  editButton: {
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
    backgroundColor: '#ff6b6b',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 10,
    color: '#333',
  },
  appointmentCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    width: '100%',
    marginBottom: 10,
    elevation: 2,
  },
  appointmentText: {
    color: '#333',
  },
  logoutButton: {
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 8,
    backgroundColor: '#ccc',
  },
  logoutButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
