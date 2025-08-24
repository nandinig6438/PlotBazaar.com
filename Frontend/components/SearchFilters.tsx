import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes';


const SearchFilters = () => {
  const navigation = useNavigation<NavigationProp>();
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home', 'ListingPg'>;
  const [searchType, setSearchType] = useState('buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');

  const types = ['buy', 'rent', 'pg', 'plot', 'commercial'];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <View style={styles.typeButtons}>
          {types.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                searchType === type && styles.activeButton,
              ]}
              onPress={() => setSearchType(type)}
            >
              <Text style={styles.buttonText}>{type.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputsContainer}>
          {/* Location Input */}
          <View style={styles.inputWrapper}>
            <Ionicons name="location-outline" size={18} color="gray" style={styles.icon} />
            <TextInput
              placeholder="Enter Location"
              value={location}
              onChangeText={setLocation}
              style={styles.input}
            />
          </View>

          {/* Property Type Picker */}
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={propertyType}
              onValueChange={(itemValue) => setPropertyType(itemValue)}
              style={styles.picker}
            >
              <Picker.Item label="Select Property Type" value="" />
              <Picker.Item label="Apartment" value="apartment" />
              <Picker.Item label="Independent House" value="house" />
              <Picker.Item label="Villa" value="villa" />
              <Picker.Item label="Plot" value="plot" />
              <Picker.Item label="Commercial" value="commercial" />
            </Picker>
          </View>

          {/* Budget Picker */}
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={budget}
              onValueChange={(itemValue) => setBudget(itemValue)}
              style={styles.picker}
            >
              <Picker.Item label="Select Budget" value="" />
              <Picker.Item label="₹0 - ₹25 Lakh" value="0-25" />
              <Picker.Item label="₹25 - ₹50 Lakh" value="25-50" />
              <Picker.Item label="₹50 - ₹75 Lakh" value="50-75" />
              <Picker.Item label="₹75 Lakh - ₹1 Crore" value="75-100" />
              <Picker.Item label="₹1 Crore+" value="100+" />
            </Picker>
          </View>

          {/* Search Button */}
          <TouchableOpacity style={styles.searchButton} onPress={() => navigation.navigate('Listing-Pg')}>
            <Ionicons name="search-outline" size={16} color="#fff" />
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.popular}>
          Popular Searches: Mumbai, Delhi, Bangalore, Pune, Chennai, Hyderabad
        </Text>
      </View>
    </ScrollView>
  );
};

export default SearchFilters;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 4,
    padding: 16,
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 8,
  },
  typeButton: {
    backgroundColor: '#e2e8f0',
    // color: '#000',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  activeButton: {
    backgroundColor: "#314361",
  },
  buttonText: {
     color: '#93c5fd'
  },
  inputsContainer: {
    gap: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 6,
    paddingLeft: 8,
    backgroundColor: '#f9fafb',
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 50,
  },
  pickerWrapper: {
    borderColor: '#cbd5e1',
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: '#f9fafb',
  },
  picker: {
    height: 50,
    paddingHorizontal: 8,
  },
  searchButton: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  popular: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 12,
    color: '#6b7280',
  },
});
