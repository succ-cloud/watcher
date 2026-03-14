import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Image,
  Alert,
  Switch,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {LinearGradient} from 'expo-linear-gradient';

const ProfileScreen = ({ navigation }) => {
  const [user, setUser] = useState({
    name: 'John Business',
    phone: '+237 6XX XXX XXX',
    email: 'john.business@email.com',
    businessName: 'Premium Tech Solutions',
    businessAddress: '123 Business Avenue, Douala, Cameroon',
    joinDate: 'January 15, 2024',
  });

  const [currentPlan, setCurrentPlan] = useState({
    name: 'Professional Plan',
    price: '$29.99',
    duration: 'month',
    features: [
      'Up to 50 product links',
      'Advanced analytics',
      'Priority support',
      'Custom branding',
    ],
    renewalDate: '2024-02-15',
  });

  const [availablePlans, setAvailablePlans] = useState([
    {
      id: 1,
      name: 'Starter',
      price: '$9.99',
      duration: 'month',
      popular: false,
      features: [
        'Up to 10 product links',
        'Basic analytics',
        'Email support',
        'Standard branding',
      ],
      color: '#667eea',
    },
    {
      id: 2,
      name: 'Professional',
      price: '$29.99',
      duration: 'month',
      popular: true,
      features: [
        'Up to 50 product links',
        'Advanced analytics',
        'Priority support',
        'Custom branding',
      ],
      color: '#764ba2',
    },
    {
      id: 3,
      name: 'Enterprise',
      price: '$79.99',
      duration: 'month',
      popular: false,
      features: [
        'Unlimited product links',
        'Real-time analytics',
        '24/7 dedicated support',
        'White-label solutions',
      ],
      color: '#f093fb',
    },
  ]);

  const [notifications, setNotifications] = useState({
    paymentAlerts: true,
    newSales: true,
    subscriptionReminders: false,
   
  });

  const toggleNotification = (type) => {
    setNotifications(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handlePlanSelection = (plan) => {
    Alert.alert(
      'Change Plan',
      `Are you sure you want to switch to ${plan.name} plan?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Proceed to Payment', 
          onPress: () => navigation.navigate('Payment', { plan })
        }
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Navigate to edit profile screen');
  };

  const handleSecurity = () => {
    Alert.alert('Security', 'Navigate to security settings');
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Contact support team');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a73e8" />
      
      {/* Header */}
      <LinearGradient
        colors={['#1a73e8', '#4285f4']}
        style={styles.header}
      >
        {/* <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity> */}
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
          <Icon name="edit" size={20} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        {/* Profile Info Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.avatar}
            >
              <Text style={styles.avatarText}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </LinearGradient>
            <TouchableOpacity style={styles.cameraButton}>
              <Icon name="photo-camera" size={16} color="#1a73e8" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.userName}>{user.name}</Text>
          <Text style={styles.userEmail}>{user.email}</Text>
          
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Icon name="business" size={20} color="#1a73e8" />
              <Text style={styles.infoLabel}>Business</Text>
              <Text style={styles.infoValue}>{user.businessName}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Icon name="phone" size={20} color="#1a73e8" />
              <Text style={styles.infoLabel}>Phone</Text>
              <Text style={styles.infoValue}>{user.phone}</Text>
            </View>
            
            <View style={styles.infoItem}>
              <Icon name="location-on" size={20} color="#1a73e8" />
              <Text style={styles.infoLabel}>Address</Text>
              <Text style={styles.infoValue} numberOfLines={2}>
                {user.businessAddress}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Icon name="calendar-today" size={20} color="#1a73e8" />
              <Text style={styles.infoLabel}>Member Since</Text>
              <Text style={styles.infoValue}>{user.joinDate}</Text>
            </View>
          </View>
        </View>

        {/* Current Plan Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Plan</Text>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.currentPlanCard}
          >
            <View style={styles.planHeader}>
              <Text style={styles.planName}>{currentPlan.name}</Text>
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>ACTIVE</Text>
              </View>
            </View>
            
            <Text style={styles.planPrice}>
              {currentPlan.price}<Text style={styles.planDuration}>/{currentPlan.duration}</Text>
            </Text>
            
            <View style={styles.featuresList}>
              {currentPlan.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Icon name="check-circle" size={16} color="#4CAF50" />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.renewalInfo}>
              <Icon name="update" size={16} color="#fff" />
              <Text style={styles.renewalText}>
                Renews on {currentPlan.renewalDate}
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* Available Plans Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upgrade Your Plan</Text>
            <Text style={styles.sectionSubtitle}>Choose the perfect plan for your business</Text>
          </View>
          
          {availablePlans.map((plan) => (
            <View key={plan.id} style={[
              styles.planCard,
              plan.popular && styles.popularPlanCard
            ]}>
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
                </View>
              )}
              
              <View style={styles.planInfo}>
                <View>
                  <Text style={styles.availablePlanName}>{plan.name}</Text>
                  <Text style={styles.availablePlanPrice}>
                    {plan.price}<Text style={styles.availablePlanDuration}>/{plan.duration}</Text>
                  </Text>
                </View>
                
                <View style={styles.availableFeatures}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.availableFeatureItem}>
                      <Icon name="check" size={14} color="#4CAF50" />
                      <Text style={styles.availableFeatureText}>{feature}</Text>
                    </View>
                  ))}
                </View>
              </View>
              
              <TouchableOpacity
                style={[
                  styles.upgradeButton,
                  { backgroundColor: plan.color },
                  plan.popular && styles.popularUpgradeButton
                ]}
                onPress={() => handlePlanSelection(plan)}
              >
                <Text style={styles.upgradeButtonText}>
                  {currentPlan.name === plan.name ? 'Current Plan' : 'Upgrade Now'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Notifications Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notification Settings</Text>
          <View style={styles.notificationsCard}>
            {Object.entries(notifications).map(([key, value]) => (
              <View key={key} style={styles.notificationItem}>
                <View>
                  <Text style={styles.notificationLabel}>
                    {key.split(/(?=[A-Z])/).join(' ')}
                  </Text>
                  <Text style={styles.notificationDescription}>
                    Receive notifications for {key.toLowerCase().replace(/([A-Z])/g, ' $1')}
                  </Text>
                </View>
                <Switch
                  value={value}
                  onValueChange={() => toggleNotification(key)}
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={value ? '#1a73e8' : '#f4f3f4'}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Additional Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleSecurity}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#ff6b6b' }]}>
                  <Icon name="security" size={20} color="#fff" />
                </View>
                <Text style={styles.settingText}>Security & Privacy</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem} onPress={handleSupport}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#4ecdc4' }]}>
                  <Icon name="support-agent" size={20} color="#fff" />
                </View>
                <Text style={styles.settingText}>Help & Support</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#45b7d1' }]}>
                  <Icon name="description" size={20} color="#fff" />
                </View>
                <Text style={styles.settingText}>Terms & Conditions</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: '#96ceb4' }]}>
                  <Icon name="info" size={20} color="#fff" />
                </View>
                <Text style={styles.settingText}>About App</Text>
              </View>
              <Icon name="chevron-right" size={24} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} href="/login" >
          <Icon name="logout" size={20} color="#f44336" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>PaymentCard Platform v1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  editButton: {
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  profileCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#fff',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  infoGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  currentPlanCard: {
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  activeBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  planPrice: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  planDuration: {
    fontSize: 16,
    fontWeight: 'normal',
  },
  featuresList: {
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 8,
  },
  renewalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 10,
    borderRadius: 8,
  },
  renewalText: {
    color: '#fff',
    fontSize: 12,
    marginLeft: 8,
  },
  planCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    position: 'relative',
  },
  popularPlanCard: {
    borderWidth: 2,
    borderColor: '#764ba2',
    elevation: 4,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: 20,
    backgroundColor: '#764ba2',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  planInfo: {
    marginBottom: 15,
  },
  availablePlanName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  availablePlanPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 10,
  },
  availablePlanDuration: {
    fontSize: 14,
    fontWeight: 'normal',
    color: '#666',
  },
  availableFeatures: {
    marginTop: 10,
  },
  availableFeatureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  availableFeatureText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
  upgradeButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: 'center',
  },
  popularUpgradeButton: {
    backgroundColor: '#764ba2',
  },
  upgradeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  notificationsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  notificationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textTransform: 'capitalize',
  },
  notificationDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingText: {
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  logoutText: {
    color: '#f44336',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});

export default ProfileScreen;