import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  useColorScheme,
  Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';

const BookingScreen = ({ navigation, route }) => {
  const colorScheme = useColorScheme();
  const fadeAnim = useState(new Animated.Value(0))[0];

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const isDark = colorScheme === 'dark';

  const selectedService = route.params?.service || null;
  const [service, setService] = useState(selectedService ? selectedService.name : '');
  const [stylist, setStylist] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const services = ['Braids', 'Massage', 'Manicure', 'Pedicure', 'Facials', 'Wig installation', 'Makeup'];
  const stylists = ['Benedicta', 'Kerren', 'Prisca', 'Juliet'];
  const availableTimes = ['8:00 AM', '10:00 AM', '12:00 AM', '2:00 PM', '3:00 PM', '5:00 PM'];

  const handleBooking = () => {
    if (!service || !stylist || !date || !time) {
      Alert.alert('Missing Information', 'Please fill in all required fields');
      return;
    }
    Alert.alert(
      'Booking Confirmed',
      `Your appointment for ${service} with ${stylist} on ${date} at ${time} has been booked.`,
      [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
    );
  };

  const themedStyles = isDark ? darkStyles : styles;

  return (
    <SafeAreaView style={themedStyles.container}>
      <Animated.View style={{ ...themedStyles.content, opacity: fadeAnim }}>
        <View style={themedStyles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={themedStyles.backButton}>Back</Text>
          </TouchableOpacity>
          <Text style={themedStyles.headerTitle}>Book Your Appointment</Text>
          <Text style={themedStyles.headerTitle}></Text>
        </View>

        <ScrollView>
          <Text style={themedStyles.sectionTitle}>Select Service</Text>
          <View style={themedStyles.optionsContainer}>
            {services.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[themedStyles.optionButton, service === item && themedStyles.selectedOption]}
                onPress={() => setService(item)}
              >
                <Text style={[themedStyles.optionText, service === item && themedStyles.selectedOptionText]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={themedStyles.sectionTitle}>Select Stylist</Text>
          <View style={themedStyles.optionsContainer}>
            {stylists.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[themedStyles.optionButton, stylist === item && themedStyles.selectedOption]}
                onPress={() => setStylist(item)}
              >
                <Text style={[themedStyles.optionText, stylist === item && themedStyles.selectedOptionText]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={themedStyles.sectionTitle}>Select Date</Text>
          <Calendar
            onDayPress={(day) => setDate(day.dateString)}
            markedDates={{
              [date]: {
                selected: true,
                marked: true,
                selectedColor: '#D291BC',
              },
            }}
            theme={{
              selectedDayBackgroundColor: '#D291BC',
              todayTextColor: '#D291BC',
              arrowColor: '#C879FF',
              backgroundColor: themedStyles.calendar.backgroundColor,
              calendarBackground: themedStyles.calendar.backgroundColor,
              dayTextColor: isDark ? '#fff' : '#333',
              textDisabledColor: '#ccc',
            }}
            style={themedStyles.calendar}
          />

          <Text style={themedStyles.sectionTitle}>Select Time</Text>
          <View style={themedStyles.optionsContainer}>
            {availableTimes.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[themedStyles.timeButton, time === item && themedStyles.selectedOption]}
                onPress={() => setTime(item)}
              >
                <Text style={[themedStyles.optionText, time === item && themedStyles.selectedOptionText]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={themedStyles.sectionTitle}>Additional Notes</Text>
          <TextInput
            style={themedStyles.notesInput}
            placeholder="Any special requests or information"
            placeholderTextColor={isDark ? '#ccc' : '#888'}
            value={notes}
            onChangeText={setNotes}
            multiline
          />

          <TouchableOpacity style={themedStyles.bookButton} onPress={handleBooking}>
            <Text style={themedStyles.bookButtonText}>Confirm Booking</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

const baseColors = {
  background: '#FFF0F5',
  primary: '#D291BC',
  accent: '#C879FF',
  light: '#FADADD',
  text: '#333',
  white: '#fff',
  black: '#000',
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: baseColors.background },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 20, paddingVertical: 15,
  },
  backButton: { fontSize: 16, color: baseColors.primary },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: baseColors.text },
  content: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 10, color: baseColors.text },
  optionsContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  optionButton: {
    backgroundColor: baseColors.light, borderRadius: 8, padding: 10,
    marginRight: 10, marginBottom: 10,
  },
  selectedOption: { backgroundColor: baseColors.primary },
  optionText: { color: baseColors.text },
  selectedOptionText: { color: baseColors.white, fontWeight: 'bold' },
  timeButton: {
    backgroundColor: baseColors.light, borderRadius: 8,
    padding: 10, marginRight: 10, marginBottom: 10,
  },
  notesInput: {
    backgroundColor: baseColors.white, borderRadius: 8,
    padding: 15, height: 100, textAlignVertical: 'top',
  },
  bookButton: {
    backgroundColor: baseColors.accent, borderRadius: 8,
    padding: 15, alignItems: 'center', marginVertical: 30,
  },
  bookButtonText: {
    color: baseColors.white, fontSize: 16, fontWeight: 'bold',
  },
  calendar: {
    borderRadius: 10, padding: 10, marginBottom: 10,
    backgroundColor: baseColors.white,
  },
});

const darkStyles = StyleSheet.create({
  ...styles,
  container: { flex: 1, backgroundColor: '#121212' },
  backButton: { fontSize: 16, color: baseColors.accent },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 10, color: '#fff' },
  optionButton: {
    backgroundColor: '#2c2c2c', borderRadius: 8, padding: 10,
    marginRight: 10, marginBottom: 10,
  },
  selectedOption: { backgroundColor: baseColors.accent },
  optionText: { color: '#fff' },
  selectedOptionText: { color: baseColors.white, fontWeight: 'bold' },
  timeButton: {
    backgroundColor: '#2c2c2c', borderRadius: 8, padding: 10,
    marginRight: 10, marginBottom: 10,
  },
  notesInput: {
    backgroundColor: '#1e1e1e', borderRadius: 8, padding: 15,
    height: 100, textAlignVertical: 'top', color: '#fff',
  },
  bookButton: {
    backgroundColor: baseColors.primary, borderRadius: 8, padding: 15,
    alignItems: 'center', marginVertical: 30,
  },
  bookButtonText: {
    color: baseColors.white, fontSize: 16, fontWeight: 'bold',
  },
  calendar: {
    borderRadius: 10, padding: 10, marginBottom: 10, backgroundColor: '#1e1e1e'
  },
});

export default BookingScreen;
