import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes'; 
import SearchFilters from './SearchFilters'; // Use your converted SearchFilters component

const { width } = Dimensions.get('window');

const HeroSection = () => {
    type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
  const navigation = useNavigation<NavigationProp>();
  return (
    <LinearGradient
      colors={['#1e293b', '#334155', '#1e40af']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.overlay} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{  justifyContent: 'center', zIndex: 10,  alignItems: 'center',
          // paddingHorizontal: 40,paddingVertical: 40,
         }}
      >

        <Text style={styles.title}>
          Find Your Dream <Text style={styles.highlight}>Property</Text>
        </Text>
        <Text style={styles.subtitle}>
          Discover the perfect home, office space, or investment opportunity
        </Text>

        <View style={styles.searchBox}>
          <SearchFilters />
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Browse Properties</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('Post-a-Property')}>
            <Text style={styles.secondaryBtnText}>Post Property FREE</Text>
          </TouchableOpacity>
        </View>

        <View className="w-full flex flex-row flex-wrap justify-between mt-10 px-2 mb-4">
          <StatBox value="10,000+" label="Properties Listed" />
          <StatBox value="5,000+" label="Happy Customers" />
          <StatBox value="500+" label="Cities Covered" />
          <StatBox value="24/7" label="Support Available" />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const StatBox = ({ value, label }: { value: string; label: string }) => (
  <View className="w-full flex-row flex-wrap justify-center items-center xs:w-1/2 md:w-2/4 lg:w-1/4 px-2 mb-4" style={styles.statBox}>
    <View className="bg-transparent p-6" >
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  </View>
);

export default HeroSection;

const styles = StyleSheet.create({
  container: {
    minHeight: 600,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    paddingVertical: 40,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  innerContainer: {
    zIndex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  highlight: {
    color: '#93c5fd',
  },
  subtitle: {
    fontSize: 18,
    color: '#e5e7eb',
    textAlign: 'center',
    marginBottom: 20,
  },
  searchBox: {
    marginBottom: 24,
    width: width - 32,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  primaryBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    margin: 6,
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    margin: 6,
  },
  secondaryBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  statsContainer: {
    marginTop: 40,
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 20,
  },
  statBox: {
    alignItems: 'center',
    // minWidth: '40%',
    marginVertical: 10,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#93c5fd',
  },
  statLabel: {
    fontSize: 12,
    color: '#d1d5db',
    textAlign: 'center',
  },
});
