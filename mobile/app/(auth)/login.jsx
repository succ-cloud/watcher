// Login.js - UPDATED VERSION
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
  Keyboard,
  Animated
} from 'react-native';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Reanimated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

// Free professional background image
const LOGIN_BACKGROUND = 'https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg';

// API configuration
const API_BASE_URL = 'http://localhost:5000/api'; // Change to your server URL

export default function Login() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [errorHandle, setErrorHandle] = useState('');
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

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

  const handlePhoneChange = (value) => {
    const formatted = formatPhoneNumber(value);
    setPhone(formatted);
    // Reset error when user starts typing
    if (errorHandle) {
      setErrorHandle('');
    }
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    // Reset error when user starts typing
    if (errorHandle) {
      setErrorHandle('');
    }
  };

  const validateInputs = () => {
    // Remove formatting to check digits only
    const phoneDigits = phone.replace(/\D/g, '');
    
    if (!phoneDigits || phoneDigits.length !== 12) {
      Alert.alert('Invalid Phone', 'Please enter a valid Cameroon phone number (e.g., +237 680 123 456)');
      return false;
    }

    if (!password || password.length < 6) {
      Alert.alert('Invalid Password', 'Password must be at least 6 characters');
      return false;
    }

    return true;
  };

  const handleLogin = async () => {
    if (!validateInputs()) return;

    setIsLoading(true);
    
    try {
      // Remove formatting from phone for API call
      const phoneDigits = phone.replace(/\D/g, '');
      
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phone: phoneDigits,
          password: password
        }),
      });

      const result = await response.json();

      if (response.ok) {
        // Save token and user data
        await AsyncStorage.setItem('token', result.token);
        await AsyncStorage.setItem('user', JSON.stringify(result.user));
        
        Alert.alert('Success', 'Login successful!');
        
        // Navigate to main app
        router.replace('/(tabs)');
      } else {
        console.log(response);
        if (response.status === 401) {
          setErrorHandle('invalid credentials');
        } else {
          setErrorHandle('');
          Alert.alert('Login Failed', result.message || 'Invalid credentials');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      setErrorHandle('');
      Alert.alert('Network Error', 'Unable to connect to server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    // Set demo credentials (use a test account from your database)
    setPhone('+237 680 000 000');
    setPassword('demo123');
    // Clear any existing error when using demo
    setErrorHandle('');
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Please contact support to reset your password.');
  };

  // Determine welcome message based on errorHandle state
  const getWelcomeMessage = () => {
    if (errorHandle === 'invalid credentials') {
      return 'Your credentials are wrong';
    }
    return 'Sign in to your business account';
  };

  // Determine welcome message color based on errorHandle state
  const getWelcomeMessageColor = () => {
    if (errorHandle === 'invalid credentials') {
      return '#FF3B30'; // Red color for error
    }
    return 'rgba(255,255,255,0.8)'; // Default color
  };

  // Determine welcome message icon based on errorHandle state
  const getWelcomeIcon = () => {
    if (errorHandle === 'invalid credentials') {
      return 'alert-circle';
    }
    return 'log-in-outline';
  };

  // Determine welcome icon color based on errorHandle state
  const getWelcomeIconColor = () => {
    if (errorHandle === 'invalid credentials') {
      return '#FF3B30';
    }
    return '#1a73e8';
  };

  return (
    <ImageBackground 
      source={{ uri: LOGIN_BACKGROUND }} 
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
                  <View style={styles.logoContainer}>
                    <Ionicons name="card" size={32} color="#1a73e8" />
                    <Text style={styles.logoText}>PaymentCard</Text>
                  </View>
                  <Text style={styles.welcomeTitle}>Welcome Back</Text>
                  
                  {/* Welcome message with icon */}
                  <View style={styles.welcomeMessageContainer}>
                    <Ionicons 
                      name={getWelcomeIcon()} 
                      size={20} 
                      color={getWelcomeIconColor()} 
                      style={styles.welcomeIcon}
                    />
                    <Text style={[
                      styles.welcomeSubtitle,
                      { color: getWelcomeMessageColor() }
                    ]}>
                      {getWelcomeMessage()}
                    </Text>
                  </View>
                </View>

                {/* Login Form */}
                <Reanimated.View 
                  entering={FadeInDown.duration(800).delay(200)}
                  style={[
                    styles.formContainer,
                    errorHandle === 'invalid credentials' && styles.formError
                  ]}
                >
                  {/* Phone Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Phone Number</Text>
                    <View style={[
                      styles.inputWrapper,
                      phoneFocused && styles.inputFocused,
                      errorHandle === 'invalid credentials' && styles.inputError
                    ]}>
                      <Ionicons 
                        name="call-outline" 
                        size={20} 
                        color={
                          errorHandle === 'invalid credentials' ? '#FF3B30' : 
                          (phoneFocused ? '#1a73e8' : '#8E8E93')
                        } 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={[
                          styles.input,
                          errorHandle === 'invalid credentials' && styles.inputTextError
                        ]}
                        placeholder="+237 680 123 456"
                        placeholderTextColor={
                          errorHandle === 'invalid credentials' ? '#FF9999' : '#8E8E93'
                        }
                        value={phone}
                        onChangeText={handlePhoneChange}
                        keyboardType="phone-pad"
                        autoComplete="tel"
                        onFocus={() => {
                          setPhoneFocused(true);
                          if (errorHandle === 'invalid credentials') {
                            setErrorHandle('');
                          }
                        }}
                        onBlur={() => setPhoneFocused(false)}
                      />
                    </View>
                    <Text style={[
                      styles.phoneHint,
                      errorHandle === 'invalid credentials' && styles.phoneHintError
                    ]}>
                      Cameroon MTN/Orange number
                    </Text>
                  </View>

                  {/* Password Input */}
                  <View style={styles.inputContainer}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <View style={[
                      styles.inputWrapper,
                      passwordFocused && styles.inputFocused,
                      errorHandle === 'invalid credentials' && styles.inputError
                    ]}>
                      <Ionicons 
                        name="lock-closed-outline" 
                        size={20} 
                        color={
                          errorHandle === 'invalid credentials' ? '#FF3B30' : 
                          (passwordFocused ? '#1a73e8' : '#8E8E93')
                        } 
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={[
                          styles.input,
                          errorHandle === 'invalid credentials' && styles.inputTextError
                        ]}
                        placeholder="Enter your password"
                        placeholderTextColor={
                          errorHandle === 'invalid credentials' ? '#FF9999' : '#8E8E93'
                        }
                        value={password}
                        onChangeText={handlePasswordChange}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        onFocus={() => {
                          setPasswordFocused(true);
                          if (errorHandle === 'invalid credentials') {
                            setErrorHandle('');
                          }
                        }}
                        onBlur={() => setPasswordFocused(false)}
                      />
                      <TouchableOpacity 
                        style={styles.eyeIcon}
                        onPress={() => setShowPassword(!showPassword)}
                      >
                        <Ionicons 
                          name={showPassword ? "eye-off-outline" : "eye-outline"} 
                          size={20} 
                          color={
                            errorHandle === 'invalid credentials' ? '#FF3B30' : '#8E8E93'
                          } 
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* Forgot Password */}
                  <TouchableOpacity 
                    style={styles.forgotPassword}
                    onPress={handleForgotPassword}
                  >
                    <Text style={[
                      styles.forgotPasswordText,
                      errorHandle === 'invalid credentials' && styles.forgotPasswordError
                    ]}>
                      Forgot your password?
                    </Text>
                  </TouchableOpacity>

                  {/* Login Button */}
                  <TouchableOpacity 
                    style={[
                      styles.loginButton,
                      isLoading && styles.loginButtonDisabled,
                      errorHandle === 'invalid credentials' && styles.loginButtonError
                    ]}
                    onPress={handleLogin}
                    disabled={isLoading}
                  >
                    <LinearGradient
                      colors={
                        errorHandle === 'invalid credentials' ? 
                        ['#FF3B30', '#FF6250'] : ['#1a73e8', '#4285f4']
                      }
                      style={styles.gradientButton}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                    >
                      {isLoading ? (
                        <View style={styles.loadingContainer}>
                          <Ionicons 
                            name="refresh" 
                            size={20} 
                            color="#FFFFFF" 
                            style={styles.spinner} 
                          />
                          <Text style={styles.loginButtonText}>Signing In...</Text>
                        </View>
                      ) : (
                        <View style={styles.buttonContent}>
                          <Text style={styles.loginButtonText}>
                            {errorHandle === 'invalid credentials' ? 'Try Again' : 'Sign In'}
                          </Text>
                          <Ionicons 
                            name={
                              errorHandle === 'invalid credentials' ? 
                              "arrow-redo-outline" : "arrow-forward"
                            } 
                            size={20} 
                            color="#FFFFFF" 
                          />
                        </View>
                      )}
                    </LinearGradient>
                  </TouchableOpacity>

                  {/* Demo Login */}
                  <TouchableOpacity 
                    style={[
                      styles.demoButton,
                      errorHandle === 'invalid credentials' && styles.demoButtonError
                    ]}
                    onPress={handleDemoLogin}
                  >
                    <Text style={[
                      styles.demoButtonText,
                      errorHandle === 'invalid credentials' && styles.demoButtonTextError
                    ]}>
                      Try Demo Account
                    </Text>
                  </TouchableOpacity>

                  {/* Divider */}
                  <View style={styles.divider}>
                    <View style={[
                      styles.dividerLine,
                      errorHandle === 'invalid credentials' && styles.dividerLineError
                    ]} />
                    <Text style={[
                      styles.dividerText,
                      errorHandle === 'invalid credentials' && styles.dividerTextError
                    ]}>
                      New to PaymentCard?
                    </Text>
                    <View style={[
                      styles.dividerLine,
                      errorHandle === 'invalid credentials' && styles.dividerLineError
                    ]} />
                  </View>

                  {/* Sign Up Button */}
                  <TouchableOpacity 
                    style={[
                      styles.signupButton,
                      errorHandle === 'invalid credentials' && styles.signupButtonError
                    ]}
                    onPress={() => router.push('/(auth)/signup')}
                  >
                    <Text style={[
                      styles.signupButtonText,
                      errorHandle === 'invalid credentials' && styles.signupButtonTextError
                    ]}>
                      Create Business Account
                    </Text>
                  </TouchableOpacity>
                </Reanimated.View>

                {/* Security Footer */}
                <View style={styles.securityFooter}>
                  <Ionicons 
                    name={
                      errorHandle === 'invalid credentials' ? 
                      "shield-outline" : "shield-checkmark"
                    } 
                    size={16} 
                    color="rgba(255,255,255,0.6)" 
                  />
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
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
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
  welcomeMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  welcomeIcon: {
    marginRight: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    textAlign: 'center',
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
  formError: {
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 48, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
  },
  inputContainer: {
    marginBottom: 20,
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
  inputTextError: {
    color: '#FF3B30',
  },
  eyeIcon: {
    padding: 4,
  },
  phoneHint: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 4,
    marginLeft: 4,
    fontStyle: 'italic',
  },
  phoneHintError: {
    color: '#FF9999',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPasswordText: {
    color: '#1a73e8',
    fontSize: 14,
    fontWeight: '600',
  },
  forgotPasswordError: {
    color: '#FF6250',
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#1a73e8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonError: {
    shadowColor: '#FF3B30',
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
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  demoButton: {
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 12,
    marginBottom: 24,
  },
  demoButtonError: {
    borderColor: '#FFD6D6',
  },
  demoButtonText: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '600',
  },
  demoButtonTextError: {
    color: '#999999',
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
  dividerLineError: {
    backgroundColor: '#FFD6D6',
  },
  dividerText: {
    color: '#8E8E93',
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '500',
  },
  dividerTextError: {
    color: '#FF9999',
  },
  signupButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1a73e8',
    alignItems: 'center',
  },
  signupButtonError: {
    borderColor: '#FF6250',
  },
  signupButtonText: {
    color: '#1a73e8',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signupButtonTextError: {
    color: '#FF6250',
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