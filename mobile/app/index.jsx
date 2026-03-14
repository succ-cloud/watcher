import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  useWindowDimensions,
  Image,
} from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Reanimated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

// Updated images focused on payment processing, mobile money, and business sales
const IMAGES = {
  HERO_BACKGROUND: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg', // Payment processing on mobile
  PROBLEM_SECTION: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg', // Business person struggling with payments
  STATS_SECTION: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg', // Sales analytics
  FEATURE_LINKS: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg', // Link sharing and social media
  FEATURE_PAYMENTS: 'https://images.pexels.com/photos-4386466/pexels-photo-4386466.jpeg', // Mobile money transaction
  FEATURE_TRACKING: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg', // Sales tracking dashboard
  FEATURE_SECURITY: 'https://images.pexels.com/photos-60504/security-protection-anti-virus-software-60504.jpeg', // Security shield
  TESTIMONIAL: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg', // Happy business owner
  CTA_BACKGROUND: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg', // Modern office
};

export default function LandingPage() {
  const { width } = useWindowDimensions();

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* ────── HERO SECTION ────── */}
      <ImageBackground 
        source={{ uri: IMAGES.HERO_BACKGROUND }} 
        style={styles.hero} 
        imageStyle={styles.heroImage}
      >
        <LinearGradient 
          colors={['rgba(26, 115, 232, 0.9)', 'rgba(66, 133, 244, 0.8)']} 
          style={styles.gradientOverlay}
        >
          <Reanimated.View 
            entering={FadeInUp.duration(800)} 
            style={styles.heroContent}
          >
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Payment Platform</Text>
            </View>
            <Text style={styles.heroTitle}>
              Generate Payment Links & Accept Mobile Money Instantly
            </Text>
            <Text style={styles.heroSubtitle}>
              Create secure payment links, share anywhere, and receive payments via Orange Money, 
              MTN Mobile Money, and cards. Track every sale in real-time.
            </Text>
            <Link href="/(auth)/login" style={styles.ctaButton}>
              <Text style={styles.ctaText}>Start Accepting Payments</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </Link>
            <Text style={styles.heroNote}>No setup fees • Instant activation • 24/7 support</Text>
          </Reanimated.View>
        </LinearGradient>
      </ImageBackground>

      {/* ────── PROBLEM SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(200)} 
        style={styles.section}
      >
        <View style={styles.sectionWithImage}>
          <Image 
            source={{ uri: IMAGES.PROBLEM_SECTION }}
            style={styles.sectionImage}
            resizeMode="cover"
          />
          <View style={styles.sectionContent}>
            <View style={styles.sectionHeader}>
              <View style={styles.iconContainer}>
                <Ionicons name="alert-circle-outline" size={24} color="#FF6B35" />
              </View>
              <Text style={styles.sectionTitle}>The Payment Collection Struggle</Text>
            </View>
            <Text style={styles.sectionText}>
              Manual payment collection costs you time and sales. Customers abandon purchases 
              when payment options are limited. Tracking sales across multiple platforms 
              becomes overwhelming without proper tools.
            </Text>
          </View>
        </View>
      </Reanimated.View>

      {/* ────── STATS SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(300)} 
        style={styles.statsSection}
      >
        <ImageBackground
          source={{ uri: IMAGES.STATS_SECTION }}
          style={styles.statsBackground}
          imageStyle={styles.statsBackgroundImage}
        >
          <LinearGradient 
            colors={['rgba(255,255,255,0.95)', 'rgba(255,255,255,0.98)']} 
            style={styles.statsGradient}
          >
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>3x</Text>
              <Text style={styles.statLabel}>Faster payment processing</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>60%</Text>
              <Text style={styles.statLabel}>Fewer abandoned carts</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>85%</Text>
              <Text style={styles.statLabel}>Mobile money usage</Text>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Reanimated.View>

      {/* ────── SOLUTION SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(400)} 
        style={styles.section}
      >
        <View style={styles.sectionHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="rocket-outline" size={24} color="#1a73e8" />
          </View>
          <Text style={styles.sectionTitle}>Everything You Need for Digital Payments</Text>
        </View>

        <View style={styles.featureGrid}>
          <View style={styles.featureCard}>
            <Image 
              source={{ uri: IMAGES.FEATURE_LINKS }}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={[styles.featureIcon, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="link" size={24} color="#1a73e8" />
            </View>
            <Text style={styles.featureTitle}>Instant Payment Links</Text>
            <Text style={styles.featureDescription}>
              Generate unique links for each product and share on social media
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Image 
              source={{ uri: IMAGES.FEATURE_PAYMENTS }}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={[styles.featureIcon, { backgroundColor: '#E8F5E8' }]}>
              <Ionicons name="phone-portrait" size={24} color="#34C759" />
            </View>
            <Text style={styles.featureTitle}>Mobile Money</Text>
            <Text style={styles.featureDescription}>
              Accept Orange Money & MTN Mobile Money payments securely
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Image 
              source={{ uri: IMAGES.FEATURE_TRACKING }}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={[styles.featureIcon, { backgroundColor: '#F0F4FF' }]}>
              <Ionicons name="trending-up" size={24} color="#5856D6" />
            </View>
            <Text style={styles.featureTitle}>Sales Tracking</Text>
            <Text style={styles.featureDescription}>
              Real-time analytics and sales performance monitoring
            </Text>
          </View>

          <View style={styles.featureCard}>
            <Image 
              source={{ uri: IMAGES.FEATURE_SECURITY }}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={[styles.featureIcon, { backgroundColor: '#FFF0F0' }]}>
              <Ionicons name="shield-checkmark" size={24} color="#FF3B30" />
            </View>
            <Text style={styles.featureTitle}>Secure Transactions</Text>
            <Text style={styles.featureDescription}>
              Bank-level security with phone verification for every transaction
            </Text>
          </View>
        </View>
      </Reanimated.View>

      {/* ────── HOW IT WORKS SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(500)} 
        style={styles.section}
      >
        <View style={styles.sectionHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="play-circle-outline" size={24} color="#1a73e8" />
          </View>
          <Text style={styles.sectionTitle}>Simple 3-Step Process</Text>
        </View>

        <View style={styles.stepsContainer}>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Create Payment Link</Text>
              <Text style={styles.stepDescription}>
                Enter product details and generate a unique payment link in seconds
              </Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Share & Promote</Text>
              <Text style={styles.stepDescription}>
                Share your payment link on social media, WhatsApp, or any platform
              </Text>
            </View>
          </View>

          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Get Paid & Track</Text>
              <Text style={styles.stepDescription}>
                Receive mobile money payments and track all sales in your dashboard
              </Text>
            </View>
          </View>
        </View>
      </Reanimated.View>

      {/* ────── PRICING SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(600)} 
        style={styles.section}
      >
        <View style={styles.sectionHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="card-outline" size={24} color="#1a73e8" />
          </View>
          <Text style={styles.sectionTitle}>Transparent Pricing</Text>
        </View>

        <View style={styles.pricingContainer}>
          {/* STARTER PLAN */}
          <View style={[styles.planCard, { width: width * 0.85 }]}>
            <View style={styles.planHeader}>
              <Text style={styles.planTitle}>Starter</Text>
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>Free</Text>
              </View>
            </View>
            <Text style={styles.planDescription}>
              Perfect for individual sellers
            </Text>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceAmount}>$0</Text>
              <Text style={styles.planPricePeriod}>/month</Text>
            </View>
            <View style={styles.planFeatures}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>10 payment links/month</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>Orange & MTN Mobile Money</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>Basic sales tracking</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.planButton}>
              <Text style={styles.planButtonTexts}>Get Started Free</Text>
            </TouchableOpacity>
          </View>

          {/* BUSINESS PLAN */}
          <View style={[styles.planCard, styles.premiumCard, { width: width * 0.85 }]}>
            <View style={styles.planHeader}>
              <Text style={styles.planTitle}>Business</Text>
              <View style={[styles.priceBadge, styles.premiumBadge]}>
                <Text style={styles.priceBadgeTexts}>Most Popular</Text>
              </View>
            </View>
            <Text style={styles.planDescription}>
              For growing businesses
            </Text>
            <View style={styles.planPrice}>
              <Text style={styles.planPriceAmount}>$9.99</Text>
              <Text style={styles.planPricePeriod}>/month</Text>
            </View>
            <View style={styles.planFeatures}>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>Unlimited payment links</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>All payment methods</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>Advanced analytics</Text>
              </View>
              <View style={styles.featureRow}>
                <Ionicons name="checkmark-circle" size={18} color="#34C759" />
                <Text style={styles.planFeature}>Priority support</Text>
              </View>
            </View>
            <TouchableOpacity style={[styles.planButton, styles.premiumButton]}>
              <Text style={styles.planButtonText}>Start 14-Day Trial</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Reanimated.View>

      {/* ────── TESTIMONIAL SECTION ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(800)} 
        style={styles.testimonialSection}
      >
        <Text style={styles.testimonialTitle}>Trusted by 5,000+ Businesses</Text>
        <View style={styles.testimonialCard}>
          <Image 
            source={{ uri: IMAGES.TESTIMONIAL }}
            style={styles.testimonialImage}
            resizeMode="cover"
          />
          <View style={styles.testimonialContent}>
            <Text style={styles.starRating}>★★★★★</Text>
            <Text style={styles.testimonialText}>
              "PaymentCard Platform transformed my business! I went from struggling with 
              manual payment collection to receiving mobile money payments instantly. 
              My sales increased by 200% in the first month!"
            </Text>
            <Text style={styles.testimonialAuthor}>— Sarah K., Fashion Boutique Owner</Text>
          </View>
        </View>
      </Reanimated.View>

      {/* ────── FINAL CTA ────── */}
      <Reanimated.View 
        entering={FadeInDown.duration(800).delay(1000)} 
        style={styles.finalCTASection}
      >
        <ImageBackground
          source={{ uri: IMAGES.CTA_BACKGROUND }}
          style={styles.finalCTABackground}
          imageStyle={styles.finalCTABackgroundImage}
        >
          <LinearGradient 
            colors={['rgba(26, 115, 232, 0.9)', 'rgba(66, 133, 244, 0.95)']} 
            style={styles.finalCTAGradient}
          >
            <Text style={styles.finalCTATitle}>Ready to Simplify Your Payments?</Text>
            <Text style={styles.finalCTASubtitle}>
              Join thousands of businesses accepting mobile money payments with ease
            </Text>
            <TouchableOpacity style={styles.finalCTAButton}>
              <Text style={styles.finalCTAText}>Create Your First Payment Link</Text>
            </TouchableOpacity>
            <Text style={styles.finalCTANote}>
              Free plan available • No commitment • Setup in 2 minutes
            </Text>
          </LinearGradient>
        </ImageBackground>
      </Reanimated.View>
    </ScrollView>
  );
}

/* ────────────────────── STYLES ────────────────────── */
const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    backgroundColor: '#FFFFFF' 
  },

  // Hero Section
  hero: { 
    height: 500, 
    justifyContent: 'center' 
  },
  heroImage: { 
    opacity: 1 
  },
  gradientOverlay: { 
    flex: 1, 
    width: '100%', 
    justifyContent: 'center', 
    paddingHorizontal: 24 
  },
  heroContent: {
    alignItems: 'center',
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 20,
  },
  badgeText: {
    fontWeight: '500',
    fontSize: 14,
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontWeight: 'bold',
    fontSize: 32,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 38,
  },
  heroSubtitle: {
    fontWeight: 'normal',
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  ctaButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  ctaText: {
    fontWeight: '600',
    color: '#1a73e8',
    fontSize: 18,
    marginRight: 8,
  },
  heroNote: {
    fontWeight: 'normal',
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },

  // Sections with Images
  section: {
    marginHorizontal: 20,
    marginVertical: 16,
    backgroundColor: '#FFFFFF',
    padding: 0,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  sectionWithImage: {
    flexDirection: 'row',
  },
  sectionImage: {
    width: 100,
    height: '100%',
  },
  sectionContent: {
    flex: 1,
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#1D1D1F',
    flex: 1,
  },
  sectionText: {
    fontWeight: 'normal',
    fontSize: 16,
    color: '#666666',
    lineHeight: 24,
  },

  // Stats Section
  statsSection: {
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    height: 120,
  },
  statsBackground: {
    flex: 1,
  },
  statsBackgroundImage: {
    opacity: 0.1,
  },
  statsGradient: {
    flex: 1,
    flexDirection: 'row',
    padding: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#1a73e8',
    marginBottom: 4,
  },
  statLabel: {
    fontWeight: 'normal',
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 16,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 8,
  },

  // Features Grid
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
    padding: 16,
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#F8F9FF',
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  featureImage: {
    width: '100%',
    height: 80,
    opacity: 0.5,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -24,
    marginBottom: 12,
  },
  featureTitle: {
    fontWeight: '600',
    fontSize: 14,
    color: '#1D1D1F',
    textAlign: 'center',
    marginBottom: 4,
    paddingHorizontal: 8,
  },
  featureDescription: {
    fontWeight: 'normal',
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 8,
    paddingBottom: 12,
  },

  // How It Works Steps
  stepsContainer: {
    padding: 20,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1a73e8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontWeight: '600',
    fontSize: 16,
    color: '#1D1D1F',
    marginBottom: 4,
  },
  stepDescription: {
    fontWeight: 'normal',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },

  // Pricing Section
  pricingContainer: {
    alignItems: 'center',
    marginTop: 8,
    padding: 16,
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  premiumCard: {
    borderColor: '#1a73e8',
    backgroundColor: '#F0F7FF',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  planTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#1D1D1F',
  },
  priceBadge: {
    backgroundColor: '#E5E5EA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  premiumBadge: {
    backgroundColor: '#1a73e8',
  },
  priceBadgeText: {
    fontWeight: '600',
    fontSize: 12,
    color: 'brown',
  },
  priceBadgeTexts: {
    fontWeight: '600',
    fontSize: 12,
    color: 'white',
  },
  planDescription: {
    fontWeight: 'normal',
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
  },
  planPrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  planPriceAmount: {
    fontWeight: 'bold',
    fontSize: 28,
    color: '#1D1D1F',
    marginRight: 4,
  },
  planPricePeriod: {
    fontWeight: 'normal',
    fontSize: 16,
    color: '#666666',
  },
  planFeatures: {
    marginBottom: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  planFeature: {
    fontWeight: 'normal',
    fontSize: 14,
    color: '#1D1D1F',
    marginLeft: 8,
  },
  featureDisabled: {
    color: '#8E8E93',
    textDecorationLine: 'line-through',
  },
  planButton: {
    backgroundColor: '#E5E5EA',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  premiumButton: {
    backgroundColor: '#1a73e8',
  },
  planButtonText: {
    fontWeight: '600',
    fontSize: 16,
    color: 'white',
  },
  planButtonTexts: {
    fontWeight: '600',
    fontSize: 16,
    color: 'black',
  },

  // Testimonial Section
  testimonialSection: {
    marginHorizontal: 20,
    marginVertical: 16,
    alignItems: 'center',
  },
  testimonialTitle: {
    fontWeight: 'bold',
    fontSize: 22,
    color: '#1D1D1F',
    textAlign: 'center',
    marginBottom: 20,
  },
  testimonialCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    width: '100%',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  testimonialImage: {
    width: 100,
    height: '100%',
  },
  testimonialContent: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  starRating: {
    fontSize: 16,
    color: '#FFCC00',
    marginBottom: 8,
  },
  testimonialText: {
    fontWeight: 'normal',
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 12,
  },
  testimonialAuthor: {
    fontWeight: '600',
    fontSize: 14,
    color: '#1D1D1F',
    textAlign: 'center',
  },

  // Final CTA
  finalCTASection: {
    margin: 20,
    borderRadius: 20,
    overflow: 'hidden',
    height: 300,
  },
  finalCTABackground: {
    flex: 1,
  },
  finalCTABackgroundImage: {
    opacity: 0.2,
  },
  finalCTAGradient: {
    flex: 1,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finalCTATitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  finalCTASubtitle: {
    fontWeight: 'normal',
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 24,
  },
  finalCTAButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 16,
  },
  finalCTAText: {
    fontWeight: '600',
    fontSize: 18,
    color: '#1a73e8',
  },
  finalCTANote: {
    fontWeight: 'normal',
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
});