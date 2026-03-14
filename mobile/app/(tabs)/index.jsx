import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Alert,
  Linking,
  RefreshControl,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

const PaymentDashboard = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  const [userData, setUserData] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [paymentLinks, setPaymentLinks] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);

  // Mock data - replace with actual API calls
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // Simulate API calls
    setRefreshing(true);
    
    // Mock subscription data - define this first
    const mockSubscription = {
      plan: "business", // starter, business, enterprise
      status: "active", // active, expired, canceled
      daysLeft: 23,
      lastRenewal: "2024-01-15",
      currentPeriodEnd: "2024-02-15",
      features: {
        maxProductLinks: 19,
        maxGeneralLinks: 1,
        availablePaymentMethods: ['orange', 'mtn', 'card'],
      },
      usage: {
        productLinksCreated: 8,
        generalLinksCreated: 1,
        totalLinks: 9
      }
    };

    // Mock user data
    setUserData({
      name: "John Business",
      businessName: "Premium Tech Solutions",
      email: "john@business.com"
    });

    // Set subscription first
    setSubscription(mockSubscription);

    // Mock payment methods based on subscription - use the local variable
    const mockPaymentMethods = [
      {
        id: 1,
        name: "Orange Money",
        provider: "Orange",
        activated: mockSubscription.plan !== 'starter', // Use local variable
        icon: "smartphone",
        color: "#FF6600",
      },
      {
        id: 2,
        name: "MTN Mobile Money",
        provider: "MTN",
        activated: mockSubscription.plan !== 'starter', // Use local variable
        icon: "phone-android",
        color: "#FFCC00",
      },
      // {
      //   id: 3,
      //   name: "Visa/Mastercard",
      //   provider: "Card",
      //   activated: mockSubscription.plan !== 'starter', // Use local variable
      //   icon: "credit-card",
      //   color: "#1a73e8",
      // },
    ];
    setPaymentMethods(mockPaymentMethods);

    // Mock payment links
    setPaymentLinks([
      {
        id: 1,
        name: "General Store Link",
        type: "general",
        transactions: 45,
        url: "https://pay.cardplatform.com/yourbusiness/general",
        isActive: true,
        isGeneralLink: true
      },
      {
        id: 2,
        name: "Premium Package",
        type: "product",
        transactions: 28,
        url: "https://pay.cardplatform.com/yourbusiness/premium",
        isActive: true
      },
      {
        id: 3,
        name: "Basic Package",
        type: "product",
        transactions: 12,
        url: "https://pay.cardplatform.com/yourbusiness/basic",
        isActive: true
      },
      {
        id: 4,
        name: "Starter Kit",
        type: "product",
        transactions: 8,
        url: "https://pay.cardplatform.com/yourbusiness/starter",
        isActive: true
      },
    ]);

    setRefreshing(false);
  };

  const onRefresh = () => {
    loadDashboardData();
  };

  const copyToClipboard = (text) => {
    Alert.alert("Copied!", "Link copied to clipboard");
  };

  const activatePaymentMethod = (methodId) => {
    if (subscription?.plan === 'starter') {
      Alert.alert(
        "Upgrade Required", 
        "Please upgrade to Business or Enterprise plan to activate payment methods"
      );
      return;
    }
    
    setPaymentMethods((methods) =>
      methods.map((method) =>
        method.id === methodId
          ? { ...method, activated: !method.activated }
          : method
      )
    );
  };

  const openLink = (url) => {
    Linking.openURL(url).catch((err) =>
      Alert.alert("Error", "Could not open the link")
    );
  };

  const handleCreateLink = () => {
    if (subscription?.plan === 'starter') {
      Alert.alert(
        "Upgrade Required",
        "Starter plan cannot create payment links. Upgrade to Business or Enterprise plan.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Upgrade", onPress: () => router.push('/subscription') }
        ]
      );
      return;
    }
    router.push('/link-generation');
  };

  const handleViewAnalytics = () => {
    if (subscription?.plan === 'starter') {
      Alert.alert(
        "Feature Not Available",
        "Advanced analytics are available with Business and Enterprise plans"
      );
      return;
    }
    router.push('/analytics');
  };

  const handleUpgradePlan = () => {
    router.push('/subscription');
  };

  // Get subscription status color
  const getStatusColor = () => {
    if (!subscription) return "#f44336";
    
    switch (subscription.status) {
      case 'active':
        return subscription.daysLeft <= 7 ? "#FF9800" : "#4CAF50";
      case 'expired':
        return "#f44336";
      case 'canceled':
        return "#ff6b35";
      default:
        return "#666";
    }
  };

  // Get status text
  const getStatusText = () => {
    if (!subscription) return "Loading...";
    
    if (subscription.status === 'active') {
      return subscription.daysLeft <= 7 ? `Expiring in ${subscription.daysLeft} days` : "Active";
    }
    return subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1);
  };

  // Calculate link usage percentage - ADD NULL CHECK
  const getLinkUsagePercentage = () => {
    if (!subscription || !subscription.usage || !subscription.features) return 0;
    const maxLinks = subscription.features.maxProductLinks;
    if (maxLinks === -1) return 0; // Unlimited
    return (subscription.usage.productLinksCreated / maxLinks) * 100;
  };

  // Check if user can create more links - ADD NULL CHECK
  const canCreateMoreLinks = () => {
    if (!subscription || !subscription.usage || !subscription.features) return false;
    if (subscription.plan === 'starter') return false;
    if (subscription.features.maxProductLinks === -1) return true; // Unlimited
    return subscription.usage.productLinksCreated < subscription.features.maxProductLinks;
  };

  // Filter and sort product links (exclude general links from ranking)
  const productLinks = paymentLinks.filter(link => link.type === 'product' && link.isActive);
  const generalLink = paymentLinks.find(link => link.type === 'general' && link.isActive);
  const sortedProductLinks = [...productLinks].sort((a, b) => b.transactions - a.transactions);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Ionicons name="card" size={32} color="#1a73e8" />
          <Text style={styles.logoText}>Dashboard</Text>
        </View>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('/profile')}
        >
          <Icon name="person" size={24} color="#1a73e8" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#1a73e8"]}
            tintColor="#1a73e8"
          />
        }
      >
        {/* Subscription Status Card */}
        <LinearGradient
          colors={["#1a73e8", "#4285f4"]}
          style={styles.subscriptionCard}
        >
          <View style={styles.subscriptionHeader}>
            <View>
              <Text style={styles.subscriptionTitle}>
                {subscription?.plan ? `${subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)} Plan` : "Loading..."}
              </Text>
              <Text style={styles.subscriptionDescription}>
                {subscription?.plan === 'starter' ? "Free plan with basic features" : 
                 subscription?.plan === 'business' ? "19 product links + 1 general link" : 
                 subscription?.plan === 'enterprise' ? "Unlimited links with premium features" : "Loading..."}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
              <Text style={styles.statusText}>
                {getStatusText()}
              </Text>
            </View>
          </View>

          <View style={styles.subscriptionDetails}>
            <View style={styles.detailItem}>
              <Icon name="update" size={20} color="#fff" />
              <Text style={styles.detailLabel}>Renewal:</Text>
              <Text style={styles.detailValue}>{subscription?.lastRenewal || "N/A"}</Text>
            </View>

            <View style={styles.detailItem}>
              <Icon name="calendar-today" size={20} color="#fff" />
              <Text style={styles.detailLabel}>Expires:</Text>
              <Text style={styles.detailValue}>
                {subscription?.currentPeriodEnd || "N/A"}
              </Text>
            </View>

            {/* Link Usage Progress */}
            {subscription?.plan !== 'starter' && (
              <View style={styles.usageContainer}>
                <View style={styles.usageHeader}>
                  <Text style={styles.usageLabel}>Link Usage</Text>
                  <Text style={styles.usageCount}>
                    {subscription?.usage?.productLinksCreated || 0}
                    {subscription?.features?.maxProductLinks !== -1 ? `/${subscription?.features?.maxProductLinks || 0}` : ""}
                  </Text>
                </View>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${getLinkUsagePercentage()}%`,
                        backgroundColor: getLinkUsagePercentage() > 80 ? "#f44336" : "#4CAF50"
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.usageHint}>
                  {canCreateMoreLinks() ? 
                    `You can create ${(subscription?.features?.maxProductLinks || 0) - (subscription?.usage?.productLinksCreated || 0)} more product links` :
                    "Plan limit reached. Upgrade for more links."}
                </Text>
              </View>
            )}

            {/* Upgrade Prompt for Starter Plan */}
            {subscription?.plan === 'starter' && (
              <TouchableOpacity 
                style={styles.upgradePrompt}
                onPress={handleUpgradePlan}
              >
                <View style={styles.upgradeContent}>
                  <Ionicons name="rocket" size={20} color="#fff" />
                  <Text style={styles.upgradeText}>Upgrade to create payment links</Text>
                  <Ionicons name="arrow-forward" size={16} color="#fff" />
                </View>
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>

        {/* Payment Methods Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Methods</Text>
          <Text style={styles.sectionSubtitle}>
            {subscription?.plan === 'starter' ? 
              "Upgrade to activate payment methods" : 
              "Activate/Deactivate payment options"}
          </Text>

          {paymentMethods.map((method) => (
            <View key={method.id} style={styles.methodCard}>
              <View style={styles.methodInfo}>
                <View
                  style={[styles.methodIcon, { backgroundColor: method.color }]}
                >
                  <Icon name={method.icon} size={24} color="#fff" />
                </View>
                <View style={styles.methodDetails}>
                  <Text style={styles.methodName}>{method.name}</Text>
                  <Text style={styles.methodProvider}>{method.provider}</Text>
                  {!method.activated && subscription?.plan !== 'starter' && (
                    <Text style={styles.inactiveText}>Click to activate</Text>
                  )}
                </View>
              </View>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  method.activated
                    ? styles.toggleActive
                    : styles.toggleInactive,
                  !method.activated && subscription?.plan === 'starter' && styles.toggleDisabled
                ]}
                onPress={() => activatePaymentMethod(method.id)}
                disabled={subscription?.plan === 'starter'}
              >
                <Text style={styles.toggleText}>
                  {subscription?.plan === 'starter' ? "LOCKED" : 
                   method.activated ? "ACTIVE" : "INACTIVE"}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Business Links Section */}
        {subscription?.plan !== 'starter' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Business Links</Text>
            <Text style={styles.sectionSubtitle}>
              Share these links to receive payments
            </Text>

            {/* General Link */}
            {generalLink && (
              <View style={styles.mainLinkCard}>
                <View style={styles.linkHeader}>
                  <View style={styles.linkTypeBadge}>
                    <Ionicons name="storefront" size={16} color="#fff" />
                    <Text style={styles.linkTypeText}>GENERAL</Text>
                  </View>
                  <Text style={styles.mainLinkTitle}>General Store Link</Text>
                </View>
                <Text style={styles.linkUrl} numberOfLines={1}>
                  {generalLink.url}
                </Text>
                <View style={styles.linkActions}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => copyToClipboard(generalLink.url)}
                  >
                    <Icon name="content-copy" size={20} color="#1a73e8" />
                    <Text style={styles.actionText}>Copy</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => openLink(generalLink.url)}
                  >
                    <Icon name="open-in-new" size={20} color="#1a73e8" />
                    <Text style={styles.actionText}>Open</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => Alert.alert("Share", "Share functionality would go here")}
                  >
                    <Icon name="share" size={20} color="#1a73e8" />
                    <Text style={styles.actionText}>Share</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Product Links Ranking */}
            {productLinks.length > 0 && (
              <View style={styles.rankingSection}>
                <View style={styles.rankingHeader}>
                  <Text style={styles.rankingTitle}>Product Links Performance</Text>
                  <Text style={styles.rankingSubtitle}>
                    Ranked by completed transactions
                  </Text>
                </View>

                {sortedProductLinks.map((link, index) => (
                  <View key={link.id} style={styles.rankingItem}>
                    <View style={styles.rankBadge}>
                      <Text style={styles.rankNumber}>#{index + 1}</Text>
                    </View>

                    <View style={styles.rankInfo}>
                      <Text style={styles.productName}>{link.name}</Text>
                      <Text style={styles.transactionCount}>
                        {link.transactions} transactions
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.linkButton}
                      onPress={() => openLink(link.url)}
                    >
                      <Icon name="launch" size={20} color="#1a73e8" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* No Links Created Yet */}
            {productLinks.length === 0 && !generalLink && (
              <View style={styles.emptyState}>
                <Ionicons name="link" size={48} color="#ccc" />
                <Text style={styles.emptyStateTitle}>No Payment Links Yet</Text>
                <Text style={styles.emptyStateText}>
                  Create your first payment link to start accepting payments
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity 
              style={styles.actionCard}
              onPress={handleCreateLink}
            >
              <LinearGradient
                colors={subscription?.plan === 'starter' ? ["#ccc", "#999"] : ["#667eea", "#764ba2"]}
                style={styles.actionGradient}
              >
                <Icon name="add-link" size={30} color="#fff" />
                <Text style={styles.actionCardText}>
                  {subscription?.plan === 'starter' ? "Upgrade to Create Links" : "Create New Link"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionCard}
              onPress={handleViewAnalytics}
            >
              <LinearGradient
                colors={subscription?.plan === 'starter' ? ["#ccc", "#999"] : ["#f093fb", "#f5576c"]}
                style={styles.actionGradient}
              >
                <Icon name="analytics" size={30} color="#fff" />
                <Text style={styles.actionCardText}>
                  {subscription?.plan === 'starter' ? "Analytics Locked" : "View Analytics"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Expiry Warning */}
        {subscription?.status === 'active' && subscription?.daysLeft <= 7 && (
          <View style={styles.warningCard}>
            <Ionicons name="warning" size={24} color="#FF9800" />
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>Plan Expiring Soon</Text>
              <Text style={styles.warningText}>
                Your {subscription.plan} plan expires in {subscription.daysLeft} days. 
                Renew to keep your payment links active.
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.warningButton}
              onPress={handleUpgradePlan}
            >
              <Text style={styles.warningButtonText}>Renew</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Expired Plan Notice */}
        {subscription?.status === 'expired' && (
          <View style={[styles.warningCard, { backgroundColor: '#ffebee' }]}>
            <Ionicons name="error" size={24} color="#f44336" />
            <View style={styles.warningContent}>
              <Text style={[styles.warningTitle, { color: '#f44336' }]}>Plan Expired</Text>
              <Text style={styles.warningText}>
                Your {subscription.plan} plan has expired. All payment links are deactivated. 
                Upgrade to reactivate your links.
              </Text>
            </View>
            <TouchableOpacity 
              style={[styles.warningButton, { backgroundColor: '#f44336' }]}
              onPress={handleUpgradePlan}
            >
              <Text style={styles.warningButtonText}>Upgrade</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a73e8",
    marginLeft: 8,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f7ff",
    justifyContent: "center",
    alignItems: "center",
  },
  subscriptionCard: {
    margin: 20,
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  subscriptionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  subscriptionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  subscriptionDescription: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  subscriptionDetails: {
    gap: 10,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  detailLabel: {
    color: "#fff",
    fontSize: 14,
    marginLeft: 5,
    fontWeight: "500",
  },
  detailValue: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: "auto",
  },
  usageContainer: {
    marginTop: 10,
  },
  usageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  usageLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  usageCount: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  progressBar: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  usageHint: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    marginTop: 4,
  },
  upgradePrompt: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 8,
    padding: 12,
    marginTop: 10,
  },
  upgradeContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  upgradeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    flex: 1,
    textAlign: "center",
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1a237e",
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  methodInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  methodIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  methodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  methodProvider: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  inactiveText: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
  toggleButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 80,
    alignItems: "center",
  },
  toggleActive: {
    backgroundColor: "#4CAF50",
  },
  toggleInactive: {
    backgroundColor: "#f44336",
  },
  toggleDisabled: {
    backgroundColor: "#ccc",
  },
  toggleText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  mainLinkCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  linkHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  linkTypeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a73e8",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  linkTypeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    marginLeft: 4,
  },
  mainLinkTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a73e8",
  },
  linkUrl: {
    fontSize: 14,
    color: "#666",
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  linkActions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    backgroundColor: "#f0f7ff",
    borderRadius: 20,
    gap: 5,
  },
  actionText: {
    color: "#1a73e8",
    fontSize: 14,
    fontWeight: "500",
  },
  rankingSection: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rankingHeader: {
    marginBottom: 15,
  },
  rankingTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a237e",
  },
  rankingSubtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  rankingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  rankBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#1a73e8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  rankNumber: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  rankInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  transactionCount: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  linkButton: {
    padding: 8,
    backgroundColor: "#f0f7ff",
    borderRadius: 20,
  },
  emptyState: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 20,
  },
  actionsGrid: {
    flexDirection: "row",
    gap: 15,
  },
  actionCard: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  actionGradient: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 120,
  },
  actionCardText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    textAlign: "center",
  },
  warningCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#FF9800",
  },
  warningContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 12,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FF9800",
    marginBottom: 4,
  },
  warningText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 18,
  },
  warningButton: {
    backgroundColor: "#FF9800",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  warningButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default PaymentDashboard;