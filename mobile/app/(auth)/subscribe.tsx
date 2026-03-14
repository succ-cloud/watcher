import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { updatePlan } from '../../utils/auth';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function Subscribe() {
  const router = useRouter();

  const selectPlan = (plan: 'basic' | 'business') => {
    updatePlan(plan);
    router.replace('/(tabs)');
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>
          Start free, upgrade anytime. No credit card required.
        </Text>
      </View>

      {/* Basic Plan Card */}
      <View style={styles.planCard}>
        <View style={styles.planHeader}>
          <Text style={styles.planName}>Starter Plan</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>FREE</Text>
            <Text style={styles.period}>forever</Text>
          </View>
          <Text style={styles.planDescription}>
            Perfect for getting started
          </Text>
        </View>

        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>10 product pages per month</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Payment tracking & receipts</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Mobile-optimized pages</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="close-circle" size={20} color="#8E8E93" />
            <Text style={[styles.featureText, styles.featureDisabled]}>
              No AI features
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={styles.selectButton}
          onPress={() => selectPlan('basic')}
        >
          <Text style={styles.selectButtonText}>Get Started Free</Text>
        </TouchableOpacity>
      </View>

      {/* Business Plan Card */}
      <View style={[styles.planCard, styles.premiumCard]}>
        <View style={styles.popularBadge}>
          <Ionicons name="star" size={12} color="#FFFFFF" />
          <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
        </View>

        <View style={styles.planHeader}>
          <Text style={[styles.planName, styles.premiumPlanName]}>Business Plan</Text>
          <View style={styles.priceContainer}>
            <Text style={[styles.price, styles.premiumPrice]}>$29</Text>
            <Text style={[styles.period, styles.premiumPeriod]}>/month</Text>
          </View>
          <Text style={styles.planDescription}>
            Everything you need to grow
          </Text>
        </View>

        <View style={styles.featuresList}>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Unlimited product pages</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Full AI image enhancement</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>AI-generated page content</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Advanced analytics</Text>
          </View>
          <View style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#34C759" />
            <Text style={styles.featureText}>Priority support</Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.selectButton, styles.premiumButton]}
          onPress={() => selectPlan('business')}
        >
          <LinearGradient
            colors={['#007AFF', '#0056CC']}
            style={styles.gradientButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.premiumButtonText}>Start Free Trial</Text>
            <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.trialNote}>14-day free trial • Cancel anytime</Text>
      </View>

      {/* Features Comparison */}
      <View style={styles.comparisonSection}>
        <Text style={styles.comparisonTitle}>Plan Comparison</Text>
        <View style={styles.comparisonGrid}>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonFeature}>Product Pages</Text>
            <Text style={styles.comparisonBasic}>10/month</Text>
            <Text style={styles.comparisonBusiness}>Unlimited</Text>
          </View>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonFeature}>AI Features</Text>
            <Ionicons name="close" size={16} color="#FF3B30" />
            <Ionicons name="checkmark" size={16} color="#34C759" />
          </View>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonFeature}>Analytics</Text>
            <Text style={styles.comparisonBasic}>Basic</Text>
            <Text style={styles.comparisonBusiness}>Advanced</Text>
          </View>
          <View style={styles.comparisonRow}>
            <Text style={styles.comparisonFeature}>Support</Text>
            <Text style={styles.comparisonBasic}>Standard</Text>
            <Text style={styles.comparisonBusiness}>Priority</Text>
          </View>
        </View>
      </View>

      {/* Guarantee Section */}
      <View style={styles.guaranteeSection}>
        <View style={styles.guaranteeCard}>
          <Ionicons name="shield-checkmark" size={24} color="#34C759" />
          <Text style={styles.guaranteeTitle}>30-Day Money Back Guarantee</Text>
          <Text style={styles.guaranteeText}>
            If you're not satisfied, we'll refund your payment. No questions asked.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 24, 
    backgroundColor: '#f8f9fa' 
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 12,
    color: '#1D1D1F'
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666666',
    lineHeight: 22,
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    position: 'relative',
  },
  premiumCard: {
    borderWidth: 2,
    borderColor: '#007AFF',
    backgroundColor: '#F0F7FF',
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  popularBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  planHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 12,
  },
  premiumPlanName: {
    color: '#007AFF',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginRight: 4,
  },
  premiumPrice: {
    color: '#007AFF',
  },
  period: {
    fontSize: 16,
    color: '#666666',
  },
  premiumPeriod: {
    color: '#007AFF',
  },
  planDescription: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  featuresList: {
    marginBottom: 24,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#666666',
    marginLeft: 12,
    flex: 1,
  },
  featureDisabled: {
    color: '#8E8E93',
    textDecorationLine: 'line-through',
  },
  selectButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    backgroundColor: 'transparent',
  },
  premiumButton: {
    borderWidth: 0,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    width: '100%',
    justifyContent: 'center',
  },
  selectButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666666',
  },
  premiumButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginRight: 8,
  },
  trialNote: {
    fontSize: 12,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 12,
  },
  comparisonSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  comparisonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    textAlign: 'center',
    marginBottom: 20,
  },
  comparisonGrid: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  comparisonFeature: {
    flex: 2,
    fontSize: 14,
    color: '#1D1D1F',
    fontWeight: '500',
  },
  comparisonBasic: {
    flex: 1,
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  comparisonBusiness: {
    flex: 1,
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    textAlign: 'center',
  },
  guaranteeSection: {
    marginBottom: 40,
  },
  guaranteeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  guaranteeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D1D1F',
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  guaranteeText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
});