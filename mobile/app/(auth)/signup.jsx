// Updated Signup.js with backend integration
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Reanimated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { authService } from '../../services/api';
import { storage } from '../../utils/storage';

// Free professional background image
const SIGNUP_BACKGROUND = 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg';

export default function Signup() {
  // Updated form state to match our User schema
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    businessAddress: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [errors, setErrors] = useState({});

  const router = useRouter();

  // Format phone number as user types
  const formatPhoneNumber = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '');
    
    // Add Cameroon code if not present
    let formatted = cleaned;
    if (cleaned.length > 0 && !cleaned.startsWith('237')) {
      formatted = `237${cleaned}`;
    }
    
    // Format as +237 XXX XXX XXX
    if (formatted.length > 3) {
      const countryCode = formatted.substring(0, 3);
      const firstPart = formatted.substring(3, 6);
      const secondPart = formatted.substring(6, 9);
      const thirdPart = formatted.substring(9, 12);
      
      let result = `+${countryCode}`;
      if (firstPart) result += ` ${firstPart}`;
      if (secondPart) result += ` ${secondPart}`;
      if (thirdPart) result += ` ${thirdPart}`;
      
      return result.trim();
    }
    
    return `+${formatted}`;
  };

  const handleInputChange = (field, value) => {
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }

    // Special handling for phone number
    if (field === 'phone') {
      const formatted = formatPhoneNumber(value);
      setFormData(prev => ({
        ...prev,
        [field]: formatted
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Function to validate Cameroon phone number
  const isValidCameroonPhone = (phone) => {
    // Remove all non-digit characters
    const digitsOnly = phone.replace(/\D/g, '');
    
    // Must be 12 digits starting with 237
    if (digitsOnly.length !== 12 || !digitsOnly.startsWith('237')) {
      return false;
    }
    
    // Check if it's a valid Cameroon mobile prefix
    const prefix = digitsOnly.substring(3, 5);
    const validPrefixes = ['67', '68', '65', '69', '66']; // MTN, Orange, Nexttel
    return validPrefixes.includes(prefix);
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidCameroonPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid Cameroon phone number (e.g., +237680123456)';
    }

    // Business name validation
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    } else if (formData.businessName.length > 100) {
      newErrors.businessName = 'Business name cannot exceed 100 characters';
    }

    // Business address validation
    if (!formData.businessAddress.trim()) {
      newErrors.businessAddress = 'Business address is required';
    } else if (formData.businessAddress.length > 200) {
      newErrors.businessAddress = 'Business address cannot exceed 200 characters';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms agreement validation
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    // Validate form
    console.log("i am in")
    if (!validateForm()) {
      Alert.alert('Validation Error', 'Please fix the errors in the form');
      return;
    }

    setIsLoading(true);
    
    try {
      // Prepare data for API call - matches our User schema
      const userData = {
        email: formData.email.toLowerCase().trim(),
        phone: formData.phone.replace(/\D/g, ''), // Send only digits
        password: formData.password,
        businessName: formData.businessName.trim(),
        businessAddress: formData.businessAddress.trim()
      };
      console.log(userData)
      // Make API call using our service 751065
      const response = await authService.register(userData);

      if (response.success) {
        // Registration successful
        Alert.alert(
          'Success!', 
          'Account created successfully! Please verify your phone number.',
          [
            {
              text: 'Verify Now',
              onPress: () => {
                // Navigate to verification screen
                router.replace({
                  pathname: '/(auth)/verify-phone',
                  params: { 
                    phone: formData.phone,
                    verificationCode: response.verificationCode // For development
                  }
                });
              }
            },
            {
              text: 'Later',
              onPress: () => {
                // Store token and user data
                storage.saveUserSession(response.token, response.user);
                router.replace('/(app)/dashboard');
              },
              style: 'cancel'
            }
          ]
        );
      } else {
        // Registration failed
        Alert.alert('Registration Failed', response.message || 'Something went wrong');
      }
    } catch (error) {
      console.error('Signup error:', error);
      
      // Handle specific error cases
      let errorMessage = 'Unable to connect to server. Please try again.';
      
      if (error.status === 400) {
        // Validation errors from backend
        if (error.data && error.data.errors) {
          const backendErrors = {};
          error.data.errors.forEach(err => {
            backendErrors[err.param] = err.msg;
          });
          setErrors(backendErrors);
          errorMessage = 'Please fix the errors in the form';
        } else {
          errorMessage = error.data?.message || 'Invalid registration data';
        }
      } else if (error.status === 409) {
        errorMessage = 'User with this email or phone already exists';
      } else if (error.status === 408) {
        errorMessage = 'Request timeout. Please check your connection';
      }
      
      Alert.alert('Registration Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTerms = () => {
    setFormData(prev => ({
      ...prev,
      agreeToTerms: !prev.agreeToTerms
    }));
    if (errors.agreeToTerms) {
      setErrors(prev => ({ ...prev, agreeToTerms: null }));
    }
  };

  return (
    <ImageBackground 
      source={{ uri: SIGNUP_BACKGROUND }} 
      style={styles.background}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.4)']}
        style={styles.gradient}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView 
              contentContainerStyle={styles.scrollContainer}
              showsVerticalScrollIndicator={false}
            >
              <Reanimated.View 
                entering={FadeInUp.duration(800)}
                style={styles.container}
              >
                {/* Header Section */}
                <View style={styles.header}>
                  <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => router.back()}
                  >
                    <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                  </TouchableOpacity>
                  
                  <View style={styles.logoContainer}>
                    <Ionicons name="card" size={32} color="#1a73e8" />
                    <Text style={styles.logoText}>PaymentCard</Text>
                  </View>
                  
                  <Text style={styles.welcomeTitle}>Create Business Account</Text>
                  <Text style={styles.welcomeSubtitle}>
                    Start accepting payments with mobile money and payment links
                  </Text>
                </View>

                {/* Signup Form */}
                <Reanimated.View 
                  entering={FadeInDown.duration(800).delay(200)}
                  style={styles.formContainer}
                >
                  {/* Email Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Email Address *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'email' && styles.inputFocused,
                      errors.email && styles.inputError
                    ]}>
                      <Ionicons 
                        name="mail-outline" 
                        size={20} 
                        color={errors.email ? '#FF3B30' : (focusedField === 'email' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="business@email.com"
                        placeholderTextColor="#8E8E93"
                        value={formData.email}
                        onChangeText={(value) => handleInputChange('email', value)}
                        
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoComplete="email"
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField('')}
                      />
                    </View>
                    {errors.email && (
                      <Text style={styles.errorText}>{errors.email}</Text>
                    )}
                  </View>

                  {/* Phone Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Phone Number *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'phone' && styles.inputFocused,
                      errors.phone && styles.inputError
                    ]}>
                      <Ionicons 
                        name="call-outline" 
                        size={20} 
                        color={errors.phone ? '#FF3B30' : (focusedField === 'phone' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="+237 680 123 456"
                        placeholderTextColor="#8E8E93"
                        value={formData.phone}
                        onChangeText={(value) => handleInputChange('phone', value)}
                        keyboardType="phone-pad"
                        autoComplete="tel"
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField('')}
                      />
                    </View>
                    <Text style={styles.phoneHint}>
                      Cameroon number only (MTN, Orange, Nexttel)
                    </Text>
                    {errors.phone && (
                      <Text style={styles.errorText}>{errors.phone}</Text>
                    )}
                  </View>

                  {/* Business Name Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Business Name *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'businessName' && styles.inputFocused,
                      errors.businessName && styles.inputError
                    ]}>
                      <Ionicons 
                        name="business-outline" 
                        size={20} 
                        color={errors.businessName ? '#FF3B30' : (focusedField === 'businessName' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="Your Business Name"
                        placeholderTextColor="#8E8E93"
                        value={formData.businessName}
                        onChangeText={(value) => handleInputChange('businessName', value)}
                        onFocus={() => setFocusedField('businessName')}
                        onBlur={() => setFocusedField('')}
                      />
                    </View>
                    {errors.businessName && (
                      <Text style={styles.errorText}>{errors.businessName}</Text>
                    )}
                  </View>

                  {/* Business Address Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Business Address *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'businessAddress' && styles.inputFocused,
                      errors.businessAddress && styles.inputError
                    ]}>
                      <Ionicons 
                        name="location-outline" 
                        size={20} 
                        color={errors.businessAddress ? '#FF3B30' : (focusedField === 'businessAddress' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={[styles.input, styles.textArea]}
                        
                        placeholder="123 Business Street, City, Country"
                        placeholderTextColor="#8E8E93"
                        value={formData.businessAddress}
                        onChangeText={(value) => handleInputChange('businessAddress', value)}
                        multiline
                        numberOfLines={2}
                        onFocus={() => setFocusedField('businessAddress')}
                        onBlur={() => setFocusedField('')}
                      />
                    </View>
                    {errors.businessAddress && (
                      <Text style={styles.errorText}>{errors.businessAddress}</Text>
                    )}
                  </View>

                  {/* Password Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Password *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'password' && styles.inputFocused,
                      errors.password && styles.inputError
                    ]}>
                      <Ionicons 
                        name="lock-closed-outline" 
                        size={20} 
                        color={errors.password ? '#FF3B30' : (focusedField === 'password' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="Create a secure password"
                        placeholderTextColor="#8E8E93"
                        value={formData.password}
                        onChangeText={(value) => handleInputChange('password', value)}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField('')}
                      />
                      <TouchableOpacity 
                        style={styles.eyeIcon}
                        onPress={() => setShowPassword(!showPassword)}
                      >
                        <Ionicons 
                          name={showPassword ? "eye-off-outline" : "eye-outline"} 
                          size={20} 
                          color="#8E8E93" 
                        />
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.passwordHint}>
                      Must be at least 6 characters
                    </Text>
                    {errors.password && (
                      <Text style={styles.errorText}>{errors.password}</Text>
                    )}
                  </View>

                  {/* Confirm Password Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Confirm Password *</Text>
                    <View style={[
                      styles.inputWrapper,
                      focusedField === 'confirmPassword' && styles.inputFocused,
                      errors.confirmPassword && styles.inputError
                    ]}>
                      <Ionicons 
                        name="lock-closed-outline" 
                        size={20} 
                        color={errors.confirmPassword ? '#FF3B30' : (focusedField === 'confirmPassword' ? '#1a73e8' : '#8E8E93')} 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="Confirm your password"
                        placeholderTextColor="#8E8E93"
                        value={formData.confirmPassword}
                        onChangeText={(value) => handleInputChange('confirmPassword', value)}
                        secureTextEntry={!showConfirmPassword}
                        autoCapitalize="none"
                        onFocus={() => setFocusedField('confirmPassword')}
                        onBlur={() => setFocusedField('')}
                      />
                      <TouchableOpacity 
                        style={styles.eyeIcon}
                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        <Ionicons 
                          name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                          size={20} 
                          color="#8E8E93" 
                        />
                      </TouchableOpacity>
                    </View>
                    {errors.confirmPassword && (
                      <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                    )}
                  </View>

                  {/* Terms Agreement */}
                  <TouchableOpacity 
                    style={styles.termsContainer}
                    onPress={toggleTerms}
                  >
                    <View style={[
                      styles.checkbox,
                      formData.agreeToTerms && styles.checkboxChecked,
                      errors.agreeToTerms && styles.checkboxError
                    ]}>
                      {formData.agreeToTerms && (
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      )}
                    </View>
                    <Text style={styles.termsText}>
                      I agree to the{' '}
                      <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                      <Text style={styles.termsLink}>Privacy Policy</Text>
                    </Text>
                  </TouchableOpacity>
                  {errors.agreeToTerms && (
                    <Text style={[styles.errorText, styles.termsError]}>{errors.agreeToTerms}</Text>
                  )}

                  {/* Sign Up Button */}
                  <TouchableOpacity 
                    style={[
                      styles.signupButton,
                      isLoading && styles.signupButtonDisabled
                    ]}
                    onPress={handleSignup}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={['#1a73e8', '#4285f4']}
                      style={styles.gradientButton}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                    >
                      {isLoading ? (
                        <View style={styles.loadingContainer}>
                          <Ionicons name="refresh" size={20} color="#FFFFFF" style={styles.spinner} />
                          <Text style={styles.signupButtonText}>Creating Account...</Text>
                        </View>
                      ) : (
                        <View style={styles.buttonContent}>
                          <Text style={styles.signupButtonText}>Create Business Account</Text>
                          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
                        </View>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Divider */}
                  <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>Already have an account?</Text>
                    <View style={styles.dividerLine} />
                  </View>

                  {/* Login Button */}
                  <TouchableOpacity 
                    style={styles.loginButton}
                    onPress={() => router.push('/(auth)/login')}
                  >
                    <Text style={styles.loginButtonText}>Sign In to Your Account</Text>
                  </TouchableOpacity>
                </Reanimated.View>

                {/* Security Footer */}
                <View style={styles.securityFooter}>
                  <Ionicons name="shield-checkmark" size={16} color="rgba(255,255,255,0.6)" />
                  <Text style={styles.securityText}>
                    Bank-level security • Mobile money integration • 24/7 support
                  </Text>
                </View>
              </Reanimated.View>
            </ScrollView>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: 8,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 22,
  },
  formContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#F8F9FA',
    paddingHorizontal: 16,
  },
  inputFocused: {
    borderColor: '#1a73e8',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#FF3B30',
    backgroundColor: '#FFF5F5',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
    color: '#1D1D1F',
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  eyeIcon: {
    padding: 4,
  },
  passwordHint: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    marginLeft: 4,
  },
  phoneHint: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    marginLeft: 4,
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 12,
    color: '#FF3B30',
    marginTop: 4,
    marginLeft: 4,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#1a73e8',
    borderColor: '#1a73e8',
  },
  checkboxError: {
    borderColor: '#FF3B30',
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  termsLink: {
    color: '#1a73e8',
    fontWeight: '600',
  },
  termsError: {
    marginLeft: 36, // Align with checkbox text
  },
  signupButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#1a73e8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  signupButtonDisabled: {
    opacity: 0.7,
  },
  gradientButton: {
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spinner: {
    marginRight: 8,
    animationDuration: '1s',
    animationIterationCount: 'infinite',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signupButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  dividerText: {
    color: '#8E8E93',
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '500',
  },
  loginButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1a73e8',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#1a73e8',
    fontSize: 16,
    fontWeight: 'bold',
  },
  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  securityText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginLeft: 8,
    textAlign: 'center',
  },
});