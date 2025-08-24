// App.jsx or App.tsx
// import React from 'react';
// import './global.css';
// import NavigationTypes from './components/navigationTypes'; // your stack navigator

// export default function App() {
//   return (<NavigationTypes/>);
// }
import React from 'react';
import './global.css';
import NavigationTypes from './components/navigationTypes';
import { Provider as PaperProvider } from 'react-native-paper';

export default function App() {
  return (
    <PaperProvider>
      <NavigationTypes />
    </PaperProvider>
  );
}