import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import 'react-native-reanimated';
import TopTabs from './TopTabs';
import { FAQAccordion } from '../components/FAQAccordion';
import { PostPropertyFormPg } from '../components/PostPropertyFormPg';
import Footer from './Footer';
import { HowItWorks } from '../components/HowItWorks';
import { Benefits } from '../components/Benefits';
import StepperForm from '../components/StepperForm';

const PostProperty = () => {
  return (
    <>
      {/* <TopTabs /> */}

       <ScrollView
      >
        <TopTabs/>
        <StepperForm/>
        {/* <PostPropertyFormPg /> */}
        <HowItWorks/>
        <Benefits/>
        <FAQAccordion />
        <Footer />
      </ScrollView>
    </>
  );
};

export default PostProperty;
