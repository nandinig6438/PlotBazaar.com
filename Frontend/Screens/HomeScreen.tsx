import React from 'react'
import { View, ScrollView } from 'react-native';
import TopTabs from '../Navigation/TopTabs';
import HeroSection from '../components/HeroSection';
import InfoSections from '../components/InfoSections';
import FeaturedProperties from '../components/FeaturedProperties';
import Footer from '../Navigation/Footer';

const HomeScreen: React.FC = () => {
  return (
   <View
     style={{ flex: 1 }}
     >
      <TopTabs />
      <ScrollView 
        className="bg-white"
        contentContainerStyle={{ flexGrow: 1}}
      >
        <HeroSection />
        <InfoSections />
        <FeaturedProperties />
        <Footer />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;