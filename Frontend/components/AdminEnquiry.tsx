import React, { useState } from 'react';
import { Search, Filter, Eye, MessageCircle, CheckCircle, Clock, User, Phone, Mail, MapPin, Home } from 'lucide-react-native';
// import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../components/ui/table';

interface Enquiry {
  id: number;
  user: {
    name: string;
    email: string;
    phone: string;
  };
  property: {
    title: string;
    location: string;
    price: string;
    owner: {
      name: string;
      email: string;
      phone: string;
    };
  };
  message: string;
  status: 'pending' | 'replied' | 'resolved';
  date: string;
  priority: 'low' | 'medium' | 'high';
}

const AdminEnquiry: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [reply, setReply] = useState('');

  const enquiries: Enquiry[] = [
    {
      id: 1,
      user: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 9876543210'
      },
      property: {
        title: 'Modern Villa in Gurgaon',
        location: 'Gurgaon, Haryana',
        price: '₹2,50,00,000',
        owner: {
          name: 'Alice Johnson',
          email: 'alice.johnson@example.com',
          phone: '+91 9876543220'
        }
      },
      message: 'I am interested in this property. Can you provide more details about the amenities and financing options?',
      status: 'pending',
      date: '2024-01-15',
      priority: 'high'
    },
    {
      id: 2,
      user: {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+91 9876543211'
      },
      property: {
        title: 'Commercial Plot in Noida',
        location: 'Noida, UP',
        price: '₹50,000/month',
        owner: {
          name: 'Bob Wilson',
          email: 'bob.wilson@example.com',
          phone: '+91 9876543221'
        }
      },
      message: 'What are the lease terms for this commercial property?',
      status: 'replied',
      date: '2024-01-14',
      priority: 'medium'
    },
    {
      id: 3,
      user: {
        name: 'Mike Johnson',
        email: 'mike@example.com',
        phone: '+91 9876543212'
      },
      property: {
        title: 'Residential Apartment',
        location: 'Mumbai, Maharashtra',
        price: '₹35,000/month',
        owner: {
          name: 'Carol Davis',
          email: 'carol.davis@example.com',
          phone: '+91 9876543222'
        }
      },
      message: 'Is this apartment available for immediate occupancy?',
      status: 'resolved',
      date: '2024-01-13',
      priority: 'low'
    },
  ];

  const filteredEnquiries = enquiries.filter(enquiry => {
    const matchesSearch = enquiry.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         enquiry.property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         enquiry.user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || enquiry.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleViewEnquiry = (enquiry: Enquiry) => {
    setSelectedEnquiry(enquiry);
    setShowModal(true);
    setReply('');
  };

  const handleReply = () => {
    if (selectedEnquiry && reply.trim()) {
      console.log(`Replying to enquiry ${selectedEnquiry.id}:`, reply);
      setShowModal(false);
      setReply('');
    }
  };

  const handleStatusChange = (enquiryId: number, newStatus: 'pending' | 'resolved') => {
    console.log(`Changing enquiry ${enquiryId} status to ${newStatus}`);
  };

  const handleContactOwner = (email: string) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className="space-y-6">
      {/* ... existing JSX content ... */}
    </div>
  );
};

export default AdminEnquiry;
