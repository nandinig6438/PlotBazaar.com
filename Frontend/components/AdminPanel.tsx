import React, { useState } from 'react';
import AdminLayout from './AdminLayout';
import DashboardContent from './AdminDashboard';
import Users from './Users';
import Properties from './Properties';
import Enquiries from './Enquiries';
import Subscriptions from './Subscriptions';
import InterestTracking from './InterestTracking';
import Settings from './Settings';

const AdminPanel: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('dashboard');

  let content = null;
  if (activeSection === 'dashboard') content = <DashboardContent />;
  else if (activeSection === 'users') content = <Users />;
  else if (activeSection === 'properties') content = <Properties />;
  else if (activeSection === 'inquiries') content = <Enquiries />;
  else if (activeSection === 'subscriptions') content = <Subscriptions />;
  else if (activeSection === 'interestTracking') content = <InterestTracking />;
  else if (activeSection === 'settings') content = <Settings />;
  // Add more sections as needed

  return (
    <AdminLayout setActiveSection={setActiveSection} activeSection={activeSection}>
      {content}
    </AdminLayout>
  );
};

export default AdminPanel; 