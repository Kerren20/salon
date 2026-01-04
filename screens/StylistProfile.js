import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const StylistProfile = ({ navigation, route }) => {
  // Get stylist data from route params
  const { stylist = {} } = route.params || {};
  
  // If no stylist data is provided, use default data
  const stylistData = {
    id: stylist.id || '1',
    name: stylist.name || 'Sarah Johnson',
    specialty: stylist.specialty || 'Hair Stylist',
    rating: stylist.rating || 4.8,
    image: stylist.image || require('../assets/icon.png'),
    bio: stylist.bio || 'Sarah has over 10 years of experience in hair styling and coloring. She specializes in modern cuts and balayage techniques. Sarah is passionate about helping clients find their perfect look.',
    experience: stylist.experience || '10+ years',
    availability: stylist.availability || 'Mon-Fri: 9AM-5PM',
  };
  
  // Sample portfolio images
  const [portfolio, setPortfolio] = useState([
    { id: '1', image: require('../assets/icon.png') },
    { id: '2', image: require('../assets/icon.png') },
    { id: '3', image: require('../assets/icon.png') },
    { id: '4', image: require('../assets/icon.png') },
    { id: '5', image: require('../assets/icon.png') },
    { id: '6', image: require('../assets/icon.png') },
  ]);
  
  // Sample reviews
  const [reviews, setReviews] = useState([
    { id: '1', user: 'Emma S.', rating: 5, comment: 'Sarah is amazing! She understood exactly what I wanted and delivered perfectly.', date: '2 weeks ago' },
    { id: '2', user: 'John D.', rating: 4, comment: 'Great service, very professional and friendly.', date: '1 month ago' },
    { id: '3', user: 'Lisa M.', rating: 5, comment: 'Best haircut I\'ve ever had! Will definitely be back.', date: '2 months ago' },
  ]);
  
  const renderPortfolioItem = ({ item }) => (
    <TouchableOpacity style={styles.portfolioItem}>
      <Image source={item.image} style={styles.portfolioImage} />
    </TouchableOpacity>
  );
  
  const renderReviewItem = ({ item }) => (
    <View style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <Text style={styles.reviewUser}>{item.user}</Text>
        <Text style={styles.reviewDate}>{item.date}</Text>
      </View>
      <View style={styles.ratingContainer}>
        {Array(5).fill(0).map((_, index) => (
          <Text key={index} style={[styles.star, index < item.rating ? styles.filledStar : styles.emptyStar]}>★</Text>
        ))}
      </View>
      <Text style={styles.reviewComment}>{item.comment}</Text>
    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Stylist Profile</Text>
        <View style={{ width: 50 }} />
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.profileHeader}>
          <Image source={stylistData.image} style={styles.profileImage} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{stylistData.name}</Text>
            <Text style={styles.profileSpecialty}>{stylistData.specialty}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>{stylistData.rating}</Text>
              <Text style={styles.ratingIcon}>★</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bioText}>{stylistData.bio}</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Experience</Text>
              <Text style={styles.infoValue}>{stylistData.experience}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Availability</Text>
              <Text style={styles.infoValue}>{stylistData.availability}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Portfolio</Text>
          <FlatList
            data={portfolio}
            renderItem={renderPortfolioItem}
            keyExtractor={item => item.id}
            numColumns={3}
            scrollEnabled={false}
          />
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reviews</Text>
          {reviews.map(item => renderReviewItem({ item }))}          
        </View>
        
        <TouchableOpacity 
          style={styles.bookButton}
          onPress={() => navigation.navigate('Booking', { stylist: stylistData })}
        >
          <Text style={styles.bookButtonText}>Book Appointment</Text>
        </TouchableOpacity>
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
  backButton: {
    fontSize: 16,
    color: '#ff6b6b',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  content: {
    padding: 20,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginRight: 20,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  profileSpecialty: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 5,
  },
  ratingIcon: {
    color: '#FFD700',
    fontSize: 16,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  bioText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginRight: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  portfolioItem: {
    flex: 1/3,
    aspectRatio: 1,
    margin: 2,
  },
  portfolioImage: {
    width: '100%',
    height: '100%',
    borderRadius: 4,
  },
  reviewItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  reviewUser: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  reviewDate: {
    fontSize: 12,
    color: '#888',
  },
  star: {
    fontSize: 14,
    marginRight: 2,
  },
  filledStar: {
    color: '#FFD700',
  },
  emptyStar: {
    color: '#e0e0e0',
  },
  reviewComment: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
  bookButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default StylistProfile;