import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  TextInput,
  Alert,
  Switch,
  Clipboard,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import LinearGradient from 'react-native-linear-gradient';
import { LinearGradient } from 'expo-linear-gradient';

const LinkGenerationScreen = ({ navigation }) => {
  const [productForm, setProductForm] = useState({
    productName: '',
    productDescription: '',
    price: '',
    currency: 'USD',
    paymentMethods: {
      orangeMoney: false,
      mtnMoney: false,
      visaMastercard: false,
    },
  });

  const [generatedLinks, setGeneratedLinks] = useState([]);
  const [activeLink, setActiveLink] = useState(null);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Sample existing links - in real app, this would come from your API
  const sampleLinks = [
    {
      id: '1',
      productName: 'Premium Package',
      productDescription: 'Complete business solution with advanced features',
      price: 250,
      currency: 'USD',
      paymentMethods: ['orangeMoney', 'mtnMoney'],
      generatedLink: 'https://pay.cardplatform.com/link/premium-package-1a2b3c',
      shortCode: 'premium-package-1a2b3c',
      createdAt: '2024-01-20T10:30:00Z',
      totalClicks: 45,
      successfulPayments: 12,
    },
    {
      id: '2',
      productName: 'Basic Package',
      productDescription: 'Essential features for small businesses',
      price: 99,
      currency: 'USD',
      paymentMethods: ['orangeMoney'],
      generatedLink: 'https://pay.cardplatform.com/link/basic-package-4d5e6f',
      shortCode: 'basic-package-4d5e6f',
      createdAt: '2024-01-19T14:20:00Z',
      totalClicks: 28,
      successfulPayments: 8,
    },
  ];

  useEffect(() => {
    // Load existing links
    setGeneratedLinks(sampleLinks);
  }, []);

  const handleInputChange = (field, value) => {
    setProductForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentMethodToggle = (method) => {
    setProductForm(prev => ({
      ...prev,
      paymentMethods: {
        ...prev.paymentMethods,
        [method]: !prev.paymentMethods[method]
      }
    }));
  };

  const generateShortCode = (productName) => {
    const randomChars = Math.random().toString(36).substring(2, 8);
    const nameSlug = productName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    return `${nameSlug}-${randomChars}`;
  };

  const validateForm = () => {
    if (!productForm.productName.trim()) {
      Alert.alert('Error', 'Please enter a product name');
      return false;
    }

    if (!productForm.price || parseFloat(productForm.price) <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return false;
    }

    const selectedMethods = Object.values(productForm.paymentMethods).filter(Boolean);
    if (selectedMethods.length === 0) {
      Alert.alert('Error', 'Please select at least one payment method');
      return false;
    }

    return true;
  };

  const handleGenerateLink = () => {
    if (!validateForm()) return;

    const shortCode = generateShortCode(productForm.productName);
    const newLink = {
      id: Date.now().toString(),
      productName: productForm.productName,
      productDescription: productForm.productDescription,
      price: parseFloat(productForm.price),
      currency: productForm.currency,
      paymentMethods: Object.keys(productForm.paymentMethods).filter(
        method => productForm.paymentMethods[method]
      ),
      generatedLink: `https://pay.cardplatform.com/link/${shortCode}`,
      shortCode: shortCode,
      createdAt: new Date().toISOString(),
      totalClicks: 0,
      successfulPayments: 0,
    };

    // In real app, you would save to database here
    setGeneratedLinks(prev => [newLink, ...prev]);
    setActiveLink(newLink);
    setShowLinkModal(true);

    // Reset form
    setProductForm({
      productName: '',
      productDescription: '',
      price: '',
      currency: 'USD',
      paymentMethods: {
        orangeMoney: false,
        mtnMoney: false,
        visaMastercard: false,
      },
    });

    Alert.alert('Success', 'Payment link generated successfully!');
  };

  const copyToClipboard = (text) => {
    Clipboard.setString(text);
    Alert.alert('Copied!', 'Link copied to clipboard');
  };

  const shareLink = (link) => {
    // In real app, you would use a sharing library
    Alert.alert('Share Link', `Share this link: ${link}`);
  };

  const handlePreview = (link) => {
    setActiveLink(link);
    setShowPreviewModal(true);
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      orangeMoney: 'smartphone',
      mtnMoney: 'phone-android',
      visaMastercard: 'credit-card',
    };
    return icons[method] || 'payment';
  };

  const getPaymentMethodColor = (method) => {
    const colors = {
      orangeMoney: '#FF6600',
      mtnMoney: '#FFCC00',
      visaMastercard: '#1a73e8',
    };
    return colors[method] || '#666';
  };

  const getPaymentMethodName = (method) => {
    const names = {
      orangeMoney: 'Orange Money',
      mtnMoney: 'MTN Mobile Money',
      visaMastercard: 'Visa/Mastercard',
    };
    return names[method] || method;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderGeneratedLink = (link) => (
    <View key={link.id} style={styles.linkCard}>
      <View style={styles.linkHeader}>
        <View style={styles.linkInfo}>
          <Text style={styles.linkProductName}>{link.productName}</Text>
          <Text style={styles.linkPrice}>
            ${link.price} {link.currency}
          </Text>
        </View>
        <View style={styles.linkStats}>
          <Text style={styles.linkStat}>{link.totalClicks} clicks</Text>
          <Text style={styles.linkStat}>{link.successfulPayments} sales</Text>
        </View>
      </View>

      <Text style={styles.linkUrl} numberOfLines={1}>
        {link.generatedLink}
      </Text>

      <View style={styles.paymentMethods}>
        {link.paymentMethods.map(method => (
          <View key={method} style={styles.paymentMethodTag}>
            <MaterialIcons
              name={getPaymentMethodIcon(method)}
              size={14}
              color={getPaymentMethodColor(method)}
            />
            <Text style={styles.paymentMethodText}>
              {getPaymentMethodName(method)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.linkActions}>
        <TouchableOpacity
          style={styles.linkAction}
          onPress={() => copyToClipboard(link.generatedLink)}
        >
          <MaterialIcons name="content-copy" size={16} color="#1a73e8" />
          <Text style={styles.linkActionText}>Copy</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkAction}
          onPress={() => shareLink(link.generatedLink)}
        >
          <MaterialIcons name="share" size={16} color="#1a73e8" />
          <Text style={styles.linkActionText}>Share</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkAction}
          onPress={() => handlePreview(link)}
        >
          <MaterialIcons name="visibility" size={16} color="#1a73e8" />
          <Text style={styles.linkActionText}>Preview</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.linkDate}>
        Created {formatDate(link.createdAt)}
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
          <Text style={styles.headerTitle}>Generate Payment Links</Text>
          <Text style={styles.headerSubtitle}>
            Create shareable payment links for your products
          </Text>
        </View>
        <View style={styles.headerStats}>
          <Text style={styles.headerStatText}>
            {generatedLinks.length} Links
          </Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Form Section */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Product Information</Text>
          <Text style={styles.sectionSubtitle}>
            Enter product details to generate a payment link
          </Text>

          <View style={styles.formCard}>
            {/* Product Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Product Name *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter product name"
                value={productForm.productName}
                onChangeText={(value) => handleInputChange('productName', value)}
              />
            </View>

            {/* Product Description */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Product Description</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder="Enter product description (optional)"
                value={productForm.productDescription}
                onChangeText={(value) => handleInputChange('productDescription', value)}
                multiline
                numberOfLines={3}
              />
            </View>

            {/* Price */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Price *</Text>
              <View style={styles.priceContainer}>
                <TextInput
                  style={[styles.textInput, styles.priceInput]}
                  placeholder="0.00"
                  value={productForm.price}
                  onChangeText={(value) => handleInputChange('price', value)}
                  keyboardType="decimal-pad"
                />
                <View style={styles.currencySelector}>
                  <Text style={styles.currencyText}>{productForm.currency}</Text>
                </View>
              </View>
            </View>

            {/* Payment Methods */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Payment Methods *</Text>
              <Text style={styles.inputDescription}>
                Select payment methods available for this product
              </Text>

              <View style={styles.paymentMethodsList}>
                {/* Orange Money */}
                <View style={styles.paymentMethodItem}>
                  <View style={styles.paymentMethodInfo}>
                    <View style={[styles.paymentMethodIcon, { backgroundColor: '#FF6600' }]}>
                      <MaterialIcons name="smartphone" size={20} color="#fff" />
                    </View>
                    <View>
                      <Text style={styles.paymentMethodName}>Orange Money</Text>
                      <Text style={styles.paymentMethodDescription}>
                        Mobile money payments via Orange
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={productForm.paymentMethods.orangeMoney}
                    onValueChange={() => handlePaymentMethodToggle('orangeMoney')}
                    trackColor={{ false: '#767577', true: '#FF6600' }}
                    thumbColor={productForm.paymentMethods.orangeMoney ? '#fff' : '#f4f3f4'}
                  />
                </View>

                {/* MTN Mobile Money */}
                <View style={styles.paymentMethodItem}>
                  <View style={styles.paymentMethodInfo}>
                    <View style={[styles.paymentMethodIcon, { backgroundColor: '#FFCC00' }]}>
                      <MaterialIcons name="phone-android" size={20} color="#fff" />
                    </View>
                    <View>
                      <Text style={styles.paymentMethodName}>MTN Mobile Money</Text>
                      <Text style={styles.paymentMethodDescription}>
                        Mobile money payments via MTN
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={productForm.paymentMethods.mtnMoney}
                    onValueChange={() => handlePaymentMethodToggle('mtnMoney')}
                    trackColor={{ false: '#767577', true: '#FFCC00' }}
                    thumbColor={productForm.paymentMethods.mtnMoney ? '#fff' : '#f4f3f4'}
                  />
                </View>

                {/* Visa/Mastercard */}
                <View style={styles.paymentMethodItem}>
                  <View style={styles.paymentMethodInfo}>
                    <View style={[styles.paymentMethodIcon, { backgroundColor: '#1a73e8' }]}>
                      <MaterialIcons name="credit-card" size={20} color="#fff" />
                    </View>
                    <View>
                      <Text style={styles.paymentMethodName}>Visa/Mastercard</Text>
                      <Text style={styles.paymentMethodDescription}>
                        Credit and debit card payments
                      </Text>
                    </View>
                  </View>
                  <Switch
                    value={productForm.paymentMethods.visaMastercard}
                    onValueChange={() => handlePaymentMethodToggle('visaMastercard')}
                    trackColor={{ false: '#767577', true: '#1a73e8' }}
                    thumbColor={productForm.paymentMethods.visaMastercard ? '#fff' : '#f4f3f4'}
                  />
                </View>
              </View>
            </View>

            {/* Generate Button */}
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateLink}
            >
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.generateButtonGradient}
              >
                <MaterialIcons name="link" size={20} color="#fff" />
                <Text style={styles.generateButtonText}>Generate Payment Link</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Generated Links Section */}
        <View style={styles.linksSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Payment Links</Text>
            <Text style={styles.sectionSubtitle}>
              {generatedLinks.length} active links
            </Text>
          </View>

          {generatedLinks.length > 0 ? (
            <View style={styles.linksList}>
              {generatedLinks.map(renderGeneratedLink)}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <MaterialIcons name="link-off" size={80} color="#ccc" />
              <Text style={styles.emptyStateTitle}>No Payment Links</Text>
              <Text style={styles.emptyStateMessage}>
                Generate your first payment link to start accepting payments
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Generated Link Modal */}
      <Modal
        visible={showLinkModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowLinkModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Payment Link Generated!</Text>
              <TouchableOpacity onPress={() => setShowLinkModal(false)}>
                <MaterialIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {activeLink && (
              <>
                <Text style={styles.modalSubtitle}>
                  Share this link with your customers
                </Text>
                
                <View style={styles.generatedLinkContainer}>
                  <Text style={styles.generatedLink} numberOfLines={2}>
                    {activeLink.generatedLink}
                  </Text>
                </View>

                <View style={styles.modalActions}>
                  <TouchableOpacity
                    style={styles.modalAction}
                    onPress={() => copyToClipboard(activeLink.generatedLink)}
                  >
                    <MaterialIcons name="content-copy" size={20} color="#1a73e8" />
                    <Text style={styles.modalActionText}>Copy Link</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalAction}
                    onPress={() => shareLink(activeLink.generatedLink)}
                  >
                    <MaterialIcons name="share" size={20} color="#1a73e8" />
                    <Text style={styles.modalActionText}>Share Link</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.linkDetails}>
                  <Text style={styles.linkDetailItem}>
                    <Text style={styles.linkDetailLabel}>Product: </Text>
                    {activeLink.productName}
                  </Text>
                  <Text style={styles.linkDetailItem}>
                    <Text style={styles.linkDetailLabel}>Price: </Text>
                    ${activeLink.price} {activeLink.currency}
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Preview Modal */}
      <Modal
        visible={showPreviewModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPreviewModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Link Preview</Text>
              <TouchableOpacity onPress={() => setShowPreviewModal(false)}>
                <MaterialIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            {activeLink && (
              <>
                <View style={styles.previewCard}>
                  <Text style={styles.previewProductName}>
                    {activeLink.productName}
                  </Text>
                  {activeLink.productDescription && (
                    <Text style={styles.previewDescription}>
                      {activeLink.productDescription}
                    </Text>
                  )}
                  <Text style={styles.previewPrice}>
                    ${activeLink.price} {activeLink.currency}
                  </Text>

                  <View style={styles.previewPaymentMethods}>
                    <Text style={styles.previewSectionTitle}>Payment Methods:</Text>
                    {activeLink.paymentMethods.map(method => (
                      <View key={method} style={styles.previewPaymentMethod}>
                        <MaterialIcons
                          name={getPaymentMethodIcon(method)}
                          size={16}
                          color={getPaymentMethodColor(method)}
                        />
                        <Text style={styles.previewPaymentMethodText}>
                          {getPaymentMethodName(method)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity style={styles.previewButton}>
                    <Text style={styles.previewButtonText}>Proceed to Payment</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.previewNote}>
                  This is a preview of how your customers will see the payment page
                </Text>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  headerStats: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  headerStatText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  formSection: {
    margin: 20,
    marginBottom: 10,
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
    marginBottom: 15,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceInput: {
    flex: 1,
    marginRight: 10,
  },
  currencySelector: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  currencyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  paymentMethodsList: {
    gap: 12,
  },
  paymentMethodItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 12,
  },
  paymentMethodInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  paymentMethodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  paymentMethodName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  paymentMethodDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  generateButton: {
    marginTop: 10,
  },
  generateButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linksSection: {
    margin: 20,
    marginBottom: 10,
  },
  sectionHeader: {
    marginBottom: 15,
  },
  linksList: {
    gap: 12,
  },
  linkCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  linkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  linkInfo: {
    flex: 1,
  },
  linkProductName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  linkPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a73e8',
  },
  linkStats: {
    alignItems: 'flex-end',
  },
  linkStat: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  linkUrl: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#f5f5f5',
    padding: 8,
    borderRadius: 6,
    marginBottom: 12,
  },
  paymentMethods: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  paymentMethodTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  paymentMethodText: {
    fontSize: 10,
    color: '#1a73e8',
    fontWeight: '500',
  },
  linkActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  linkAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f7ff',
    borderRadius: 16,
    gap: 4,
  },
  linkActionText: {
    fontSize: 12,
    color: '#1a73e8',
    fontWeight: '500',
  },
  linkDate: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  generatedLinkContainer: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  generatedLink: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  modalAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  modalActionText: {
    color: '#1a73e8',
    fontSize: 14,
    fontWeight: '600',
  },
  linkDetails: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
  },
  linkDetailItem: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  linkDetailLabel: {
    fontWeight: '600',
    color: '#666',
  },
  previewCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  previewProductName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  previewDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
    lineHeight: 20,
  },
  previewPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a73e8',
    textAlign: 'center',
    marginBottom: 20,
  },
  previewPaymentMethods: {
    marginBottom: 20,
  },
  previewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  previewPaymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  previewPaymentMethodText: {
    fontSize: 14,
    color: '#666',
  },
  previewButton: {
    backgroundColor: '#1a73e8',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  previewButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  previewNote: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default LinkGenerationScreen;