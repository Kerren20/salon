import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AdminDashboard = ({ navigation }) => {
  // State for active tab
  const [activeTab, setActiveTab] = useState('appointments');
  
  // Sample data for appointments
  const [appointments, setAppointments] = useState([
    { id: '1', client: 'Franka Owusu', service: 'Braids', stylist: 'Prisca', date: 'Jun 15', time: '10:00 AM', status: 'confirmed' },
    { id: '2', client: 'Omini Benis', service: 'Massage', stylist: 'Benedicta', date: 'Jun 15', time: '2:00 PM', status: 'confirmed' },
    { id: '3', client: 'Lisa Quama', service: 'Manicure', stylist: 'Kerren', date: 'Jun 16', time: '11:00 AM', status: 'pending' },
    { id: '4', client: 'Qweenstar Annang', service: 'Facial', stylist: 'Juliet', date: 'Jun 17', time: '3:00 PM', status: 'confirmed' },
    { id: '5', client: 'Nana Ama', service: 'Pedicure', stylist: 'Kerren', date: 'Jun 18', time: '1:00 PM', status: 'cancelled' },
  ]);
  
  // Sample data for stylists
  const [stylists, setStylists] = useState([
    { id: '1', name: 'Kerren', specialty: 'Hair Stylist', appointments: 24, rating: 4.8 },
    { id: '2', name: 'Prisca', specialty: 'Colorist', appointments: 18, rating: 4.9 },
    { id: '3', name: 'Juliet', specialty: 'Nail Technician', appointments: 15, rating: 4.7 },
  ]);
  
  // Sample data for services
  const [services, setServices] = useState([
    { id: '1', name: 'Braids', price: '$30', duration: '45 min', bookings: 42 },
    { id: '2', name: 'Massage', price: '$75', duration: '120 min', bookings: 28 },
    { id: '3', name: 'Manicure', price: '$25', duration: '30 min', bookings: 35 },
    { id: '4', name: 'Pedicure', price: '$35', duration: '45 min', bookings: 22 },
    { id: '5', name: 'Facials', price: '$50', duration: '60 min', bookings: 18 },
    { id: '6', name: 'Wig Installation', price: '$30', duration: '20 min', bookings: 20 },
    { id: '5', name: 'MakeUp', price: '$45', duration: '60 min', bookings: 18 },
  ]);
  
  // Search functionality
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter data based on search query
  const filteredAppointments = appointments.filter(item => 
    item.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.stylist.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredStylists = stylists.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredServices = services.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Render appointment item
  const renderAppointmentItem = ({ item }) => (
    <TouchableOpacity style={styles.appointmentItem}>
      <View style={styles.appointmentHeader}>
        <Text style={styles.clientName}>{item.client}</Text>
        <View style={[styles.statusBadge, 
          item.status === 'confirmed' ? styles.confirmedBadge : 
          item.status === 'pending' ? styles.pendingBadge : 
          styles.cancelledBadge
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.appointmentDetails}>
        <Text style={styles.detailText}>Service: {item.service}</Text>
        <Text style={styles.detailText}>Stylist: {item.stylist}</Text>
        <Text style={styles.detailText}>Date: {item.date} at {item.time}</Text>
      </View>
      <View style={styles.appointmentActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.cancelButton]}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
  
  // Render stylist item
  const renderStylistItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.stylistItem}
      onPress={() => navigation.navigate('StylistProfile', { stylist: item })}
    >
      <View style={styles.stylistHeader}>
        <Text style={styles.stylistName}>{item.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.ratingIcon}>★</Text>
        </View>
      </View>
      <Text style={styles.stylistSpecialty}>{item.specialty}</Text>
      <Text style={styles.appointmentCount}>{item.appointments} appointments this month</Text>
      <View style={styles.stylistActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Schedule</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
  
  // Render service item
  const renderServiceItem = ({ item }) => (
    <TouchableOpacity style={styles.serviceItem}>
      <View style={styles.serviceHeader}>
        <Text style={styles.serviceName}>{item.name}</Text>
        <Text style={styles.servicePrice}>{item.price}</Text>
      </View>
      <Text style={styles.serviceDuration}>Duration: {item.duration}</Text>
      <Text style={styles.serviceBookings}>{item.bookings} bookings</Text>
      <View style={styles.serviceActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={styles.logoutButton}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'appointments' && styles.activeTab]}
          onPress={() => setActiveTab('appointments')}
        >
          <Text style={[styles.tabText, activeTab === 'appointments' && styles.activeTabText]}>Appointments</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'stylists' && styles.activeTab]}
          onPress={() => setActiveTab('stylists')}
        >
          <Text style={[styles.tabText, activeTab === 'stylists' && styles.activeTabText]}>Stylists</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'services' && styles.activeTab]}
          onPress={() => setActiveTab('services')}
        >
          <Text style={[styles.tabText, activeTab === 'services' && styles.activeTabText]}>Services</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.content}>
        {activeTab === 'appointments' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Appointments</Text>
              <TouchableOpacity>
                <Text style={styles.addButton}>+ Add New</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={filteredAppointments}
              renderItem={renderAppointmentItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
        
        {activeTab === 'stylists' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Salon Stylists</Text>
              <TouchableOpacity>
                <Text style={styles.addButton}>+ Add New</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={filteredStylists}
              renderItem={renderStylistItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
        
        {activeTab === 'services' && (
          <View>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Salon Services</Text>
              <TouchableOpacity>
                <Text style={styles.addButton}>+ Add New</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={filteredServices}
              renderItem={renderServiceItem}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  logoutButton: {
    color: '#ff6b6b',
    fontSize: 16,
  },
  searchContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#ff6b6b',
  },
  tabText: {
    fontSize: 16,
    color: '#888',
  },
  activeTabText: {
    color: '#ff6b6b',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    color: '#ff6b6b',
    fontSize: 16,
  },
  // Appointment styles
  appointmentItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  appointmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  clientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  confirmedBadge: {
    backgroundColor: '#e6f7ee',
  },
  pendingBadge: {
    backgroundColor: '#fff8e6',
  },
  cancelledBadge: {
    backgroundColor: '#ffebee',
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  appointmentDetails: {
    marginBottom: 10,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  appointmentActions: {
    flexDirection: 'row',
  },
  actionButton: {
    backgroundColor: '#e6e6e6',
    borderRadius: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  actionButtonText: {
    fontSize: 14,
    color: '#333',
  },
  cancelButton: {
    backgroundColor: '#ffebee',
  },
  cancelButtonText: {
    color: '#f44336',
  },
  // Stylist styles
  stylistItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  stylistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  stylistName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 5,
  },
  ratingIcon: {
    color: '#FFD700',
    fontSize: 14,
  },
  stylistSpecialty: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  appointmentCount: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  stylistActions: {
    flexDirection: 'row',
  },
  // Service styles
  serviceItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  serviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b6b',
  },
  serviceDuration: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  serviceBookings: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  serviceActions: {
    flexDirection: 'row',
  },
  deleteButton: {
    backgroundColor: '#ffebee',
  },
  deleteButtonText: {
    color: '#f44336',
  },
});

export default AdminDashboard;