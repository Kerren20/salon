import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

// Add the Section component definition
const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionContent}>{children}</View>
  </View>
);

const StylistsDetail = () => {
    const route = useRoute();
    const { stylistId } = route.params;
    const [stylist, setStylist] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const db = getFirestore();
        const ref = doc(db, 'stylists', stylistId);
        getDoc(ref).then(snapshot => {
          if (snapshot.exists()) {
            const data = snapshot.data();
            // Ensure all required arrays exist
            setStylist({
              ...data,
              services: data.services || [],
              favorites: data.favorites || [],
              testimonials: data.testimonials || [],
            });
            setLoading(false);
          } else {
            console.warn('No such stylist!');
            setLoading(false);
          }
        }).catch(err => {
          console.error(err);
          setLoading(false);
        });
    }, [stylistId]);

    if (loading) {
        return <ActivityIndicator style={{ flex: 1 }} />;
      }
      
      if (!stylist) {
        return (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Stylist not found</Text>
          </View>
        );
      }
      
      return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          {/* 1. Header */}
          <Text style={styles.name}>{stylist.name}</Text>
          <Text style={styles.subheading}>{stylist.specialties}</Text>
    
          {/* 2. About */}
          <Section title={`About ${stylist.name.split(' ')[0]}`}>
            <Text style={styles.paragraph}>{stylist.about}</Text>
          </Section>
    
          {/* 3. What She Does */}
          <Section title="What She Does">
            {(stylist.services || []).map((s, i) => (
              <View key={i} style={styles.item}>
                <Text style={styles.itemTitle}>{s.title}</Text>
                <Text style={styles.itemDesc}>{s.description}</Text>
              </View>
            ))}
          </Section>
    
          {/* 4. Favorite Treatments */}
          <Section title="Favorite Treatments">
            {(stylist.favorites || []).map((f, i) => (
              <View key={i} style={styles.item}>
                <Text style={styles.itemTitle}>{f.title}:</Text>
                <Text style={styles.itemDesc}>{f.note}</Text>
              </View>
            ))}
          </Section>
    
          {/* 5. Testimonials */}
          <Section title="What Clients Say">
            {(stylist.testimonials || []).map((t, i) => (
              <View key={i} style={styles.testimonial}>
                <Text style={styles.quote}>{t.quote}</Text>
                <Text style={styles.author}>{t.author}</Text>
              </View>
            ))}
          </Section>
    
          {/* 6. Motto */}
          <Section title="Her Motto">
            <Text style={styles.motto}>{stylist.motto || ''}</Text>
          </Section>
        </ScrollView>
      );
}

export default StylistsDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionContent: {
    marginLeft: 8,
  },
  paragraph: {
    lineHeight: 22,
  },
  item: {
    marginBottom: 12,
  },
  itemTitle: {
    fontWeight: 'bold',
  },
  itemDesc: {
    color: '#444',
  },
  testimonial: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  quote: {
    fontStyle: 'italic',
    marginBottom: 8,
  },
  author: {
    textAlign: 'right',
    fontWeight: 'bold',
  },
  motto: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    padding: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
  },
});