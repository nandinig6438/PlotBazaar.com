import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Users, Home, Clock, MessageCircle, CheckCircle } from 'lucide-react-native';

const stats = [
  {
    title: 'Total Users',
    value: '1,250',
    sub: 'Last Month',
    trend: '+15%',
    icon: <Users size={28} color="#2563eb" />, // blue
    iconBg: 'bg-blue-50',
  },
  {
    title: 'Total Properties',
    value: '850',
    sub: 'Last Month',
    trend: '+10%',
    icon: <Home size={28} color="#22c55e" />, // green
    iconBg: 'bg-green-50',
  },
  {
    title: 'Pending Properties',
    value: '50',
    sub: 'Awaiting Review',
    icon: <Clock size={28} color="#f59e42" />, // orange
    iconBg: 'bg-orange-50',
  },
  {
    title: 'Total Inquiries',
    value: '200',
    sub: 'This Week',
    trend: '+12',
    icon: <MessageCircle size={28} color="#a78bfa" />, // purple
    iconBg: 'bg-purple-50',
  },
  {
    title: 'Subscribed Users',
    value: '320',
    sub: 'Active Subscriptions',
    icon: <CheckCircle size={28} color="#22c55e" />, // green
    iconBg: 'bg-green-50',
  },
];

const recentActivities = [
  {
    id: 1,
    user: 'Emily Carter',
    label: 'User',
    labelColor: 'bg-slate-100 text-slate-700',
    action: 'Registered a new account',
    date: '2023-09-15',
  },
  {
    id: 2,
    user: 'David Lee',
    label: 'Subscription',
    labelColor: 'bg-red-100 text-red-600',
    action: 'Applied for premium subscription',
    date: '2023-09-14',
  },
  {
    id: 3,
    user: 'Olivia Brown',
    label: 'Property',
    labelColor: 'bg-slate-900 text-white',
    action: 'Posted new property',
    link: { text: 'Luxury Villa in Downtown', url: '/properties/1' },
    date: '2023-09-12',
  },
  {
    id: 4,
    user: 'Ethan Clark',
    label: 'Inquiry',
    labelColor: 'bg-slate-100 text-slate-700',
    action: 'Sent inquiry for',
    link: { text: 'Modern Apartment', url: '/properties/2' },
    date: '2023-09-10',
  },
  {
    id: 5,
    user: 'Sophia Green',
    label: 'User',
    labelColor: 'bg-slate-100 text-slate-700',
    action: 'Registered a new account',
    date: '2023-09-08',
  },
];

const ActivityRow = ({ activity, isLast, extraBottomSpace, onLinkPress }: { activity: typeof recentActivities[0]; isLast: boolean; extraBottomSpace?: boolean; onLinkPress?: (url: string) => void }) => (
  <TouchableOpacity
    activeOpacity={0.95}
    className={`flex-row justify-between items-start py-4 border-b border-slate-100${isLast ? ' border-b-0' : ''}${extraBottomSpace ? ' mb-4' : ''} rounded-lg transition-all duration-150 hover:bg-slate-50`}
    style={{ minHeight: 56 }}
    disabled={!activity.link}
    onPress={() => activity.link && onLinkPress && onLinkPress(activity.link.url)}
  >
    <View className="flex-1">
      <View className="flex-row items-center mb-1">
        <Text className="font-semibold text-slate-800">{activity.user}</Text>
        <Text className={`text-xs px-2 py-1 rounded-full ml-2 ${activity.labelColor}`}>{activity.label}</Text>
      </View>
      <View className="flex-row flex-wrap items-center">
        <Text className="text-slate-600 text-base">
          {activity.action}
          {activity.link && (
            <Text
              className=""
              onPress={() => onLinkPress && onLinkPress(activity.link.url)}
            >
              {' '}{activity.link.text}
            </Text>
          )}
        </Text>
      </View>
    </View>
    <Text className="text-slate-400 text-base min-w-[100px] text-right font-medium">{activity.date}</Text>
  </TouchableOpacity>
);

const DashboardContent: React.FC = () => {
  // Handler for link presses (could be navigation or external link)
  const handleLinkPress = (url: string) => {
    // For now, just log. Replace with navigation logic as needed.
    console.log('Navigate to:', url);
  };
  return (
    <View className="w-full min-h-screen bg-slate-50 relative mb-8">
      {/* Header */}
      <Text className="text-3xl font-bold text-slate-900 mt-2">Dashboard</Text>
      <Text className="text-lg text-slate-600 mb-8">Welcome back, Sarah</Text>

      {/* Stats Cards */}
      <View className="max-w-5xl mx-auto flex flex-col gap-8">
        {/* Stats Card */}
        <View className="bg-white rounded-xl shadow border border-slate-100 p-6 mb-2">
          <View className="flex flex-row flex-wrap gap-6">
            {stats.map((stat, idx) => (
              <View
                key={idx}
                className="bg-slate-50 rounded-lg border border-slate-100 p-4 flex-1 min-w-[220px] max-w-xs items-start flex-row gap-4"
                style={{ minWidth: 220, maxWidth: 280 }}
              >
                <View className={`w-12 h-12 rounded-full items-center justify-center ${stat.iconBg} mt-1`}>{stat.icon}</View>
                <View>
                  <Text className="text-slate-500 text-base font-medium mb-1">{stat.title}</Text>
                  <Text className="text-3xl font-bold text-slate-900 leading-tight">{stat.value}</Text>
                  <View className="flex-row items-center gap-2 mt-1">
                    {stat.trend && (
                      <Text className="text-xs text-blue-600 font-semibold">{stat.trend}</Text>
                    )}
                    <Text className="text-xs text-slate-400">{stat.sub}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activity Card */}
        <View className="bg-white rounded-xl shadow border border-slate-100 p-6 min-h-[320px] mb-12">
          <Text className="text-2xl font-bold text-slate-900 mb-4">Recent Activity</Text>
          {recentActivities.map((activity, idx) => (
            <ActivityRow
              key={activity.id}
              activity={activity}
              isLast={idx === recentActivities.length - 1}
              extraBottomSpace={idx === recentActivities.length - 1}
              onLinkPress={handleLinkPress}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default DashboardContent;