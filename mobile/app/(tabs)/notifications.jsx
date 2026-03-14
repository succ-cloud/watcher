import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  RefreshControl,
  Switch,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';

const NotificationScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([]);
  const [notificationSettings, setNotificationSettings] = useState({
    newSales: true,
    paymentAlerts: true,
    subscriptionUpdates: true,
  });
  const [refreshing, setRefreshing] = useState(false);

  // Sample notification data
  const sampleNotifications = [
    {
      id: 1,
      type: 'new_sales',
      title: 'New Sale Completed!',
      message: 'You received a payment of $250 for Premium Package',
      time: '2 minutes ago',
      read: false,
      icon: 'shopping-cart',
      color: '#4CAF50',
    },
    {
      id: 2,
      type: 'payment_alerts',
      title: 'Payment Received',
      message: 'Mobile Money payment of $150 confirmed from John Doe',
      time: '1 hour ago',
      read: false,
      icon: 'payment',
      color: '#2196F3',
    },
    {
      id: 3,
      type: 'subscription_updates',
      title: 'Subscription Renewal',
      message: 'Your Professional plan will renew in 7 days',
      time: '5 hours ago',
      read: true,
      icon: 'update',
      color: '#FF9800',
    },
    {
      id: 4,
      type: 'new_sales',
      title: 'New Sale Completed!',
      message: 'You received a payment of $99 for Basic Package',
      time: '1 day ago',
      read: true,
      icon: 'shopping-cart',
      color: '#4CAF50',
    },
    {
      id: 5,
      type: 'payment_alerts',
      title: 'Payment Failed',
      message: 'Card payment of $75 failed. Please check payment details',
      time: '2 days ago',
      read: true,
      icon: 'error-outline',
      color: '#f44336',
    },
    {
      id: 6,
      type: 'subscription_updates',
      title: 'Plan Upgraded',
      message: 'Your account has been upgraded to Enterprise plan',
      time: '3 days ago',
      read: true,
      icon: 'trending-up',
      color: '#9C27B0',
    },
  ];

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    // Simulate API call
    setNotifications(sampleNotifications);
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate network request
    setTimeout(() => {
      loadNotifications();
      setRefreshing(false);
    }, 1500);
  };

  const toggleNotificationSetting = (type) => {
    setNotificationSettings(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const getNotificationIcon = (type) => {
    const icons = {
      new_sales: 'shopping-cart',
      payment_alerts: 'payment',
      subscription_updates: 'update',
    };
    return icons[type] || 'notifications';
  };

  const getNotificationColor = (type) => {
    const colors = {
      new_sales: '#4CAF50',
      payment_alerts: '#2196F3',
      subscription_updates: '#FF9800',
    };
    return colors[type] || '#666';
  };

  const getUnreadCount = () => {
    return notifications.filter(notification => !notification.read).length;
  };

  const renderNotificationItem = (notification) => (
    <TouchableOpacity
      key={notification.id}
      style={[
        styles.notificationItem,
        !notification.read && styles.unreadNotification,
      ]}
      onPress={() => markAsRead(notification.id)}
    >
      <View style={styles.notificationLeft}>
        <View
          style={[
            styles.notificationIcon,
            { backgroundColor: notification.color },
          ]}
        >
          <MaterialIcons
            name={notification.icon}
            size={20}
            color="#fff"
          />
        </View>
        <View style={styles.notificationContent}>
          <Text style={styles.notificationTitle}>{notification.title}</Text>
          <Text style={styles.notificationMessage} numberOfLines={2}>
            {notification.message}
          </Text>
          <Text style={styles.notificationTime}>{notification.time}</Text>
        </View>
      </View>
      {!notification.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  const renderSettingsSection = () => (
    <View style={styles.settingsSection}>
      <Text style={styles.settingsTitle}>Notification Preferences</Text>
      <Text style={styles.settingsSubtitle}>
        Choose what type of notifications you want to receive
      </Text>

      <View style={styles.settingsCard}>
        {/* New Sales Setting */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View
              style={[
                styles.settingIcon,
                { backgroundColor: '#4CAF50' },
              ]}
            >
              <MaterialIcons name="shopping-cart" size={20} color="#fff" />
            </View>
            <View>
              <Text style={styles.settingLabel}>New Sales</Text>
              <Text style={styles.settingDescription}>
                Get notified when you make new sales
              </Text>
            </View>
          </View>
          <Switch
            value={notificationSettings.newSales}
            onValueChange={() => toggleNotificationSetting('newSales')}
            trackColor={{ false: '#767577', true: '#4CAF50' }}
            thumbColor={notificationSettings.newSales ? '#fff' : '#f4f3f4'}
          />
        </View>

        {/* Payment Alerts Setting */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View
              style={[
                styles.settingIcon,
                { backgroundColor: '#2196F3' },
              ]}
            >
              <MaterialIcons name="payment" size={20} color="#fff" />
            </View>
            <View>
              <Text style={styles.settingLabel}>Payment Alerts</Text>
              <Text style={styles.settingDescription}>
                Receive alerts for payment confirmations and failures
              </Text>
            </View>
          </View>
          <Switch
            value={notificationSettings.paymentAlerts}
            onValueChange={() => toggleNotificationSetting('paymentAlerts')}
            trackColor={{ false: '#767577', true: '#2196F3' }}
            thumbColor={notificationSettings.paymentAlerts ? '#fff' : '#f4f3f4'}
          />
        </View>

        {/* Subscription Updates Setting */}
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <View
              style={[
                styles.settingIcon,
                { backgroundColor: '#FF9800' },
              ]}
            >
              <MaterialIcons name="update" size={20} color="#fff" />
            </View>
            <View>
              <Text style={styles.settingLabel}>Subscription Updates</Text>
              <Text style={styles.settingDescription}>
                Updates about your subscription plan and renewals
              </Text>
            </View>
          </View>
          <Switch
            value={notificationSettings.subscriptionUpdates}
            onValueChange={() => toggleNotificationSetting('subscriptionUpdates')}
            trackColor={{ false: '#767577', true: '#FF9800' }}
            thumbColor={notificationSettings.subscriptionUpdates ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialIcons name="notifications-off" size={80} color="#ccc" />
      <Text style={styles.emptyStateTitle}>No Notifications</Text>
      <Text style={styles.emptyStateMessage}>
        You're all caught up! New notifications will appear here.
      </Text>
    </View>
  );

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
          onPress={() => navigation?.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity> */}
        <View>
          <Text style={styles.headerTitle}>Notifications</Text>
          {getUnreadCount() > 0 && (
            <Text style={styles.headerSubtitle}>
              {getUnreadCount()} unread notifications
            </Text>
          )}
        </View>
        <View style={styles.headerActions}>
          {notifications.length > 0 && (
            <>
              <TouchableOpacity 
                style={styles.headerAction}
                onPress={markAllAsRead}
              >
                <MaterialIcons name="drafts" size={20} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.headerAction}
                onPress={clearAllNotifications}
              >
                <MaterialIcons name="delete-sweep" size={20} color="#fff" />
              </TouchableOpacity>
            </>
          )}
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#1a73e8']}
            tintColor="#1a73e8"
          />
        }
      >
        {/* Settings Section */}
        {renderSettingsSection()}

        {/* Notifications List */}
        <View style={styles.notificationsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Recent Notifications
            </Text>
            <Text style={styles.sectionSubtitle}>
              {notifications.length} total notifications
            </Text>
          </View>

          {notifications.length > 0 ? (
            <View style={styles.notificationsList}>
              {notifications.map(renderNotificationItem)}
            </View>
          ) : (
            renderEmptyState()
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.actionGradient}
              >
                <MaterialIcons name="drafts" size={30} color="#fff" />
                <Text style={styles.actionText}>Mark All Read</Text>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <LinearGradient
                colors={['#f093fb', '#f5576c']}
                style={styles.actionGradient}
              >
                <MaterialIcons name="delete-sweep" size={30} color="#fff" />
                <Text style={styles.actionText}>Clear All</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Notifications are stored locally on your device
          </Text>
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
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAction: {
    padding: 8,
    marginLeft: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
  },
  settingsSection: {
    margin: 20,
    marginBottom: 10,
  },
  settingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 5,
  },
  settingsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  settingsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  settingDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  notificationsSection: {
    margin: 20,
    marginBottom: 10,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  notificationsList: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  unreadNotification: {
    backgroundColor: '#f8fdff',
  },
  notificationLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1a73e8',
    marginLeft: 10,
  },
  emptyState: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  actionsSection: {
    margin: 20,
    marginBottom: 10,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 15,
  },
  actionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
  },
  actionText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    marginTop: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});

export default NotificationScreen;