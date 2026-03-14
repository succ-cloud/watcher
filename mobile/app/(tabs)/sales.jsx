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
  RefreshControl,
  Modal,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock data - in real app, this would come from your API
const mockSalesData = {
  sales: [
    {
      id: "1",
      productName: "Premium Package",
      amount: 250.00,
      currency: "USD",
      customerPhone: "+237680123456",
      status: "completed",
      paymentMethod: "Orange Money",
      date: "2024-01-20T10:30:00Z",
      transactionId: "TXN001234",
      businessId: "BUS001"
    },
    {
      id: "2",
      productName: "Basic Package",
      amount: 99.00,
      currency: "USD",
      customerPhone: "+237651234567",
      status: "pending",
      paymentMethod: "MTN Mobile Money",
      date: "2024-01-20T09:15:00Z",
      transactionId: "TXN001235",
      businessId: "BUS001"
    },
    {
      id: "3",
      productName: "Enterprise Solution",
      amount: 500.00,
      currency: "USD",
      customerPhone: "+237690987654",
      status: "completed",
      paymentMethod: "Visa Card",
      date: "2024-01-19T14:45:00Z",
      transactionId: "TXN001236",
      businessId: "BUS001"
    },
    {
      id: "4",
      productName: "Starter Kit",
      amount: 49.00,
      currency: "USD",
      customerPhone: "+237671234567",
      status: "pending",
      paymentMethod: "Orange Money",
      date: "2024-01-19T11:20:00Z",
      transactionId: "TXN001237",
      businessId: "BUS001"
    },
    {
      id: "5",
      productName: "Premium Package",
      amount: 250.00,
      currency: "USD",
      customerPhone: "+237681112233",
      status: "completed",
      paymentMethod: "MTN Mobile Money",
      date: "2024-01-18T16:10:00Z",
      transactionId: "TXN001238",
      businessId: "BUS001"
    },
    {
      id: "6",
      productName: "Basic Package",
      amount: 99.00,
      currency: "USD",
      customerPhone: "+237651122334",
      status: "completed",
      paymentMethod: "Orange Money",
      date: "2024-01-18T13:25:00Z",
      transactionId: "TXN001239",
      businessId: "BUS001"
    },
    {
      id: "7",
      productName: "Enterprise Solution",
      amount: 500.00,
      currency: "USD",
      customerPhone: "+237691234567",
      status: "pending",
      paymentMethod: "Visa Card",
      date: "2024-01-17T15:40:00Z",
      transactionId: "TXN001240",
      businessId: "BUS001"
    },
    {
      id: "8",
      productName: "Starter Kit",
      amount: 49.00,
      currency: "USD",
      customerPhone: "+237670987654",
      status: "completed",
      paymentMethod: "MTN Mobile Money",
      date: "2024-01-17T10:05:00Z",
      transactionId: "TXN001241",
      businessId: "BUS001"
    }
  ]
};

const SalesScreen = ({ navigation }) => {
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');
  const [selectedSale, setSelectedSale] = useState(null);

  useEffect(() => {
    loadSales();
  }, []);

  useEffect(() => {
    // Show only last 5 sales by default
    const lastFiveSales = [...sales]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
    setFilteredSales(lastFiveSales);
  }, [sales]);

  const loadSales = () => {
    // Simulate API call
    setSales(mockSalesData.sales);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      loadSales();
      setRefreshing(false);
    }, 1500);
  };

  // Function to normalize phone numbers for search
  const normalizePhoneNumber = (phone) => {
    // Remove all non-digit characters and the +237 prefix
    return phone.replace(/\D/g, '').replace(/^237/, '');
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      // If search is empty, show last 5 sales
      const lastFiveSales = [...sales]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);
      setFilteredSales(lastFiveSales);
      return;
    }

    // Normalize the search query (remove non-digits and +237)
    const normalizedSearch = normalizePhoneNumber(searchQuery);
    
    // Search only by customer phone number
    const filtered = sales.filter(sale => {
      const normalizedCustomerPhone = normalizePhoneNumber(sale.customerPhone);
      return normalizedCustomerPhone.includes(normalizedSearch);
    });
    
    setFilteredSales(filtered);
  };

  const handleVerifyPhone = (sale) => {
    setSelectedSale(sale);
    setShowSearchModal(true);
  };

  const confirmPhoneVerification = () => {
    if (!phoneInput.trim()) {
      Alert.alert('Error', 'Please enter the phone number');
      return;
    }

    // Normalize both the input and the stored phone number for comparison
    const normalizedInput = normalizePhoneNumber(phoneInput);
    const normalizedCustomerPhone = normalizePhoneNumber(selectedSale.customerPhone);

    // Check if the entered phone matches the sale's customer phone
    if (normalizedInput === normalizedCustomerPhone) {
      // Update sale status to completed
      const updatedSales = sales.map(sale =>
        sale.id === selectedSale.id ? { ...sale, status: 'completed' } : sale
      );
      setSales(updatedSales);
      
      Alert.alert('Success', 'Transaction verified successfully!');
      setShowSearchModal(false);
      setPhoneInput('');
      setSelectedSale(null);
    } else {
      Alert.alert('Error', 'Invalid phone number. Please try again.');
    }
  };

  const handleDeleteSale = (sale) => {
    if (sale.status === 'pending') {
      Alert.alert(
        'Cannot Delete',
        'Pending transactions cannot be deleted. Please verify the phone number first.',
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Delete Sale',
      `Are you sure you want to delete this sale record?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedSales = sales.filter(s => s.id !== sale.id);
            setSales(updatedSales);
          },
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    return status === 'completed' ? '#4CAF50' : '#FF9800';
  };

  const getStatusIcon = (status) => {
    return status === 'completed' ? 'check-circle' : 'pending';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const renderSaleItem = (sale) => (
    <View key={sale.id} style={styles.saleCard}>
      <View style={styles.saleHeader}>
        <View style={styles.saleInfo}>
          <Text style={styles.productName}>{sale.productName}</Text>
          <Text style={styles.transactionId}>{sale.transactionId}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(sale.status) }]}>
          <MaterialIcons 
            name={getStatusIcon(sale.status)} 
            size={14} 
            color="#fff" 
          />
          <Text style={styles.statusText}>
            {sale.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.saleDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Amount:</Text>
          <Text style={styles.amountText}>
            {formatCurrency(sale.amount, sale.currency)}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Payment Method:</Text>
          <Text style={styles.detailValue}>{sale.paymentMethod}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Date:</Text>
          <Text style={styles.detailValue}>{formatDate(sale.date)}</Text>
        </View>
      </View>

      <View style={styles.saleActions}>
        {sale.status === 'pending' && (
          <TouchableOpacity
            style={styles.verifyButton}
            onPress={() => handleVerifyPhone(sale)}
          >
            <MaterialIcons name="verified" size={16} color="#fff" />
            <Text style={styles.verifyButtonText}>Verify Phone</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={[
            styles.deleteButton,
            sale.status === 'pending' && styles.deleteButtonDisabled
          ]}
          onPress={() => handleDeleteSale(sale)}
          disabled={sale.status === 'pending'}
        >
          <MaterialIcons 
            name="delete" 
            size={16} 
            color={sale.status === 'pending' ? '#ccc' : '#f44336'} 
          />
          <Text style={[
            styles.deleteButtonText,
            sale.status === 'pending' && styles.deleteButtonTextDisabled
          ]}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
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
          <Text style={styles.headerTitle}>Sales Records</Text>
          <Text style={styles.headerSubtitle}>
            {sales.filter(s => s.status === 'pending').length} pending transactions
          </Text>
        </View>
        <View style={styles.headerStats}>
          <Text style={styles.headerStatText}>
            Total: {sales.length}
          </Text>
        </View>
      </LinearGradient>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by customer phone number..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            keyboardType="phone-pad"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <MaterialIcons name="clear" size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Search Instructions */}
      <View style={styles.instructionsContainer}>
        <MaterialIcons name="info" size={16} color="#666" />
        <Text style={styles.instructionsText}>
          Search by phone number. You can use formats like: 680123456, +237680123456, or 237680123456
        </Text>
      </View>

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
        {/* Sales Summary */}
        <View style={styles.summarySection}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            style={styles.summaryCard}
          >
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{sales.length}</Text>
              <Text style={styles.summaryLabel}>Total Sales</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {sales.filter(s => s.status === 'completed').length}
              </Text>
              <Text style={styles.summaryLabel}>Completed</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {sales.filter(s => s.status === 'pending').length}
              </Text>
              <Text style={styles.summaryLabel}>Pending</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Sales List */}
        <View style={styles.salesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {searchQuery ? 'Search Results' : 'Recent Sales'}
            </Text>
            <Text style={styles.sectionSubtitle}>
              {filteredSales.length} records found
            </Text>
          </View>

          {filteredSales.length > 0 ? (
            <View style={styles.salesList}>
              {filteredSales.map(renderSaleItem)}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <MaterialIcons name="receipt-long" size={80} color="#ccc" />
              <Text style={styles.emptyStateTitle}>
                {searchQuery ? 'No Sales Found' : 'No Sales Records'}
              </Text>
              <Text style={styles.emptyStateMessage}>
                {searchQuery 
                  ? 'No sales found for this phone number. Try a different number.' 
                  : 'No sales records available. Generate payment links to start receiving payments.'
                }
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Phone Verification Modal */}
      <Modal
        visible={showSearchModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSearchModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Verify Phone Number</Text>
            <Text style={styles.modalSubtitle}>
              Enter the customer's phone number to verify this transaction
            </Text>
            
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter phone number (e.g., 680123456 or +237680123456)"
              value={phoneInput}
              onChangeText={setPhoneInput}
              keyboardType="phone-pad"
              autoFocus={true}
            />

            <Text style={styles.modalNote}>
              You can enter the number with or without +237 prefix
            </Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => {
                  setShowSearchModal(false);
                  setPhoneInput('');
                  setSelectedSale(null);
                }}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirm}
                onPress={confirmPhoneVerification}
              >
                <Text style={styles.modalConfirmText}>Verify</Text>
              </TouchableOpacity>
            </View>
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
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 10,
    gap: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#1a73e8',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  instructionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 10,
    gap: 8,
  },
  instructionsText: {
    fontSize: 12,
    color: '#666',
    flex: 1,
    lineHeight: 16,
  },
  summarySection: {
    margin: 20,
    marginBottom: 10,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: 20,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  summaryDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  salesSection: {
    margin: 20,
    marginBottom: 10,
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
  salesList: {
    gap: 12,
  },
  saleCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  saleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  saleInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  transactionId: {
    fontSize: 12,
    color: '#666',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  saleDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a73e8',
  },
  saleActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  verifyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#f44336',
    gap: 6,
  },
  deleteButtonDisabled: {
    borderColor: '#ccc',
  },
  deleteButtonText: {
    color: '#f44336',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButtonTextDisabled: {
    color: '#ccc',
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
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a237e',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  phoneInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  modalNote: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  modalCancel: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalCancelText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
  },
  modalConfirm: {
    flex: 1,
    backgroundColor: '#1a73e8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalConfirmText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SalesScreen;