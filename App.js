import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  Modal,
  Dimensions,
  Switch,
} from 'react-native';

const { width } = Dimensions.get('window');

const COLORS = {
  primary: '#5669FF',
  primaryDark: '#3D4AC7',
  primaryLight: '#ECEFFF',
  heading: '#120D26',
  body: '#747688',
  lightGray: '#E6E6E6',
  surface: '#F8F9FA',
  sports: '#F0635A',
  music: '#F59762',
  food: '#29D697',
  art: '#46CDFB',
  white: '#FFFFFF',
  cardBg: '#FFFFFF',
  border: '#EEF0F5',
  inputBg: '#FFFFFF',
};

const CITIES = [
  'New York, USA',
  'London, UK',
  'Tokyo, Japan',
  'Paris, France',
  'Hà Nội, VN',
  'TP. Hồ Chí Minh, VN',
];

const CATEGORIES = [
  { id: 'sports', name: 'Sports', icon: '🏀', bg: '#F0635A' },
  { id: 'music', name: 'Music', icon: '🎵', bg: '#F59762' },
  { id: 'food', name: 'Food', icon: '🍕', bg: '#29D697' },
  { id: 'art', name: 'Art', icon: '🎨', bg: '#46CDFB' },
];

const ONBOARDING_SLIDES = [
  {
    id: '1',
    title: 'Explore Upcoming and Nearby Events',
    description: 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Web Event Planning & Event Booking App',
    description: 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form.',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'To Look Up More Events or Activities Nearby By Map',
    description: 'In publishing and graphic design, Lorem ipsum is a placeholder text commonly used to demonstrate the visual form.',
    image: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&auto=format&fit=crop&q=80',
  },
];

const INITIAL_EVENTS = [
  {
    id: '1',
    title: 'International Band Music Concert',
    category: 'music',
    dateDay: '10',
    dateMonth: 'JUNE',
    fullDate: '10 June, 2026',
    time: 'Tuesday, 4:00PM - 9:00PM',
    location: 'Gala Convention Center',
    address: '36 Guild Street London, UK',
    price: 120,
    priceLabel: '$120',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&auto=format&fit=crop&q=80',
    organizer: 'Ashfak Sayem',
    organizerRole: 'Organizer',
    organizerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    attendeesCount: 20,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    ],
    about: 'Enjoy your favorite music band with a vibrant crowd and fantastic atmosphere! Immerse yourself in great tunes, delicious cocktails, and memorable performances with top international musicians.',
  },
  {
    id: '2',
    title: "Joash Ong's Live In Concert",
    category: 'music',
    dateDay: '14',
    dateMonth: 'JULY',
    fullDate: '14 July, 2026',
    time: 'Friday, 7:00PM - 11:00PM',
    location: 'Radius Gallery & Hall',
    address: 'Radius Gallery, Santa Cruz, CA',
    price: 85,
    priceLabel: '$85',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    organizer: 'SoundWave Global',
    organizerRole: 'Organizer',
    organizerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    attendeesCount: 35,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80',
    ],
    about: 'An exclusive night with Joash Ong performing original singles and acoustic classics. VIP ticket holders receive backstage passes and complimentary merchandise.',
  },
  {
    id: '3',
    title: 'World Street Food Carnival',
    category: 'food',
    dateDay: '22',
    dateMonth: 'AUG',
    fullDate: '22 August, 2026',
    time: 'Saturday, 11:00AM - 10:00PM',
    location: 'Central Park West End',
    address: 'Central Park, New York, NY',
    price: 30,
    priceLabel: '$30',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80',
    organizer: 'Culinary Arts Hub',
    organizerRole: 'Organizer',
    organizerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80',
    attendeesCount: 150,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    ],
    about: 'Taste the best dishes from over 40 global culinary masters. Live street performances, cooking demonstrations, and craft beverage pairings throughout the day.',
  },
  {
    id: '4',
    title: 'Women Leadership & Tech Summit',
    category: 'sports',
    dateDay: '05',
    dateMonth: 'SEP',
    fullDate: '05 September, 2026',
    time: 'Wednesday, 9:00AM - 5:00PM',
    location: 'TechHub Innovation Center',
    address: '54 West 21st St, New York, NY',
    price: 150,
    priceLabel: '$150',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    organizer: 'WomenInTech Org',
    organizerRole: 'Organizer',
    organizerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
    attendeesCount: 88,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80',
    ],
    about: 'Join influential tech founders, engineers, and venture capitalists to discuss the future of AI, web engineering, and diversity in technological leadership.',
  },
  {
    id: '5',
    title: 'Modern Abstract Art Exhibition',
    category: 'art',
    dateDay: '18',
    dateMonth: 'OCT',
    fullDate: '18 October, 2026',
    time: 'Sunday, 10:00AM - 6:00PM',
    location: 'Metropolitan Art Pavilion',
    address: '125 W 18th St, New York, NY',
    price: 45,
    priceLabel: '$45',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80',
    organizer: 'Met Modern Art',
    organizerRole: 'Organizer',
    organizerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    attendeesCount: 42,
    attendeeAvatars: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80',
    ],
    about: 'Over 80 curated pieces from emerging contemporary abstract artists across 15 nations, featuring live interactive digital art projections.',
  },
];

const NOTIFICATIONS_DATA = [
  { id: '1', title: 'David invited you to Music Concert', time: 'Just now', icon: '🎉', unread: true },
  { id: '2', title: 'Your ticket #EVH-83921 is ready!', time: '1 hour ago', icon: '🎟️', unread: true },
  { id: '3', title: 'Event starting in 2 hours: Tech Summit', time: 'Yesterday', icon: '⏰', unread: false },
];

const FRIENDS_LIST = [
  { id: '1', name: 'Alex Johnson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { id: '2', name: 'Sophia Miller', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { id: '3', name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: '4', name: 'Emma Watson', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },
];

export default function App() {
  // Screen Flow: 'splash' -> 'onboarding' -> 'signin' -> 'signup' -> 'verification' -> 'forgot' -> 'main'
  const [currentScreen, setCurrentScreen] = useState('signin');
  const [onboardingIndex, setOnboardingIndex] = useState(0);

  // Authentication Fields
  const [authEmail, setAuthEmail] = useState('ashfak.sayem@eventhub.com');
  const [authPassword, setAuthPassword] = useState('123456');
  const [authName, setAuthName] = useState('Ashfak Sayem');
  const [authConfirmPass, setAuthConfirmPass] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [otpCode, setOtpCode] = useState(['4', '8', '2', '1']);
  const [currentUser, setCurrentUser] = useState({
    name: 'Ashfak Sayem',
    email: 'ashfak.sayem@eventhub.com',
  });

  // Main App Navigation & States
  const [currentTab, setCurrentTab] = useState('explore'); // explore, events, map, profile
  const [eventsTab, setEventsTab] = useState('upcoming');
  const [selectedLocation, setSelectedLocation] = useState('New York, USA');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookmarkedIds, setBookmarkedIds] = useState(['1', '3']);
  const [followedOrganizers, setFollowedOrganizers] = useState(['Ashfak Sayem']);

  // Modals
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showAllEventsModal, setShowAllEventsModal] = useState(false);

  // Checkout states
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [ticketType, setTicketType] = useState('standard');
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [lastTicket, setLastTicket] = useState(null);
  const [bookedTickets, setBookedTickets] = useState([
    {
      code: 'EVH-774910',
      event: INITIAL_EVENTS[0],
      quantity: 2,
      totalPrice: 240,
      date: '10 June, 2026',
    },
  ]);

  // Filters state
  const [selectedTimeFilter, setSelectedTimeFilter] = useState('Today');
  const [isReadMore, setIsReadMore] = useState(false);
  const [invitedFriends, setInvitedFriends] = useState([]);

  // Toast / Status Message
  const [statusMessage, setStatusMessage] = useState(null);

  const showToast = (msg) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 2500);
  };

  // Auth Handlers
  const handleSignIn = () => {
    if (!authEmail || !authPassword) {
      showToast('Please enter email and password');
      return;
    }
    setCurrentUser({
      name: authName || 'Ashfak Sayem',
      email: authEmail,
    });
    setCurrentScreen('main');
    showToast('Signed in successfully! Welcome to EventHub 🎉');
  };

  const handleSignUp = () => {
    if (!authName || !authEmail || !authPassword) {
      showToast('Please fill all required fields');
      return;
    }
    setCurrentScreen('verification');
  };

  const handleVerifyOtp = () => {
    setCurrentUser({
      name: authName,
      email: authEmail,
    });
    setCurrentScreen('main');
    showToast('Account verified successfully! 🚀');
  };

  const handleSignOut = () => {
    setShowDrawer(false);
    setCurrentScreen('signin');
    showToast('Signed out of EventHub');
  };

  // Main Event Handlers
  const toggleBookmark = (id) => {
    const isSaved = bookmarkedIds.includes(id);
    setBookmarkedIds((prev) =>
      isSaved ? prev.filter((i) => i !== id) : [...prev, id]
    );
    showToast(isSaved ? 'Removed from Bookmarks' : 'Saved to Bookmarks ❤️');
  };

  const toggleFollowOrganizer = (name) => {
    const isFollowed = followedOrganizers.includes(name);
    setFollowedOrganizers((prev) =>
      isFollowed ? prev.filter((n) => n !== name) : [...prev, name]
    );
    showToast(isFollowed ? `Unfollowed ${name}` : `Following ${name} 🎉`);
  };

  const toggleInviteFriend = (id) => {
    setInvitedFriends((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSendInvites = () => {
    setShowInviteModal(false);
    showToast(`Invites sent to ${invitedFriends.length || 'your'} friends! 🚀`);
    setInvitedFriends([]);
  };

  const handleOpenCheckout = (event) => {
    setSelectedEvent(event);
    setTicketQuantity(1);
    setShowCheckoutModal(true);
  };

  const handleCompletePayment = () => {
    const multiplier = ticketType === 'vip' ? 1.5 : ticketType === 'early' ? 0.8 : 1.0;
    const finalPrice = Math.round(selectedEvent.price * multiplier * ticketQuantity);
    const newTicket = {
      code: 'EVH-' + Math.floor(100000 + Math.random() * 900000),
      event: selectedEvent,
      quantity: ticketQuantity,
      ticketType: ticketType.toUpperCase(),
      totalPrice: finalPrice,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setBookedTickets([newTicket, ...bookedTickets]);
    setLastTicket(newTicket);
    setShowCheckoutModal(false);
    setSelectedEvent(null);
    setShowSuccessModal(true);
  };

  // Filtered Events
  const filteredEvents = INITIAL_EVENTS.filter((e) => {
    const matchCategory = !selectedCategory || e.category === selectedCategory;
    const matchSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const filteredUpcoming = filteredEvents.slice(0, 3);
  const filteredNearby = filteredEvents.slice(2);

  // ==========================================
  // SCREEN: SPLASH
  // ==========================================
  if (currentScreen === 'splash') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center' }]}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
        <View style={styles.splashLogoBox}>
          <Text style={{ fontSize: 50 }}>🎟️</Text>
        </View>
        <Text style={styles.splashBrandTitle}>EventHub</Text>
        <Text style={styles.splashBrandTagline}>DISCOVER • CONNECT • BOOK</Text>
        <TouchableOpacity
          style={styles.splashStartBtn}
          onPress={() => setCurrentScreen('onboarding')}
        >
          <Text style={styles.splashStartBtnText}>GET STARTED →</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: ONBOARDING CAROUSEL
  // ==========================================
  if (currentScreen === 'onboarding') {
    const slide = ONBOARDING_SLIDES[onboardingIndex];
    return (
      <SafeAreaView style={styles.onboardingContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        {/* Top Skip Button */}
        <View style={styles.onboardingTopBar}>
          <TouchableOpacity onPress={() => setCurrentScreen('signin')}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Slide Image */}
        <View style={styles.onboardingImageContainer}>
          <Image source={{ uri: slide.image }} style={styles.onboardingImage} />
        </View>

        {/* Slide Bottom Card */}
        <View style={styles.onboardingCard}>
          <Text style={styles.onboardingTitle}>{slide.title}</Text>
          <Text style={styles.onboardingDesc}>{slide.description}</Text>

          {/* Dots Indicator & Next Button Row */}
          <View style={styles.onboardingNavRow}>
            <View style={styles.dotsRow}>
              {ONBOARDING_SLIDES.map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.dot,
                    onboardingIndex === i && styles.dotActive,
                  ]}
                />
              ))}
            </View>

            <TouchableOpacity
              style={styles.onboardingNextBtn}
              onPress={() => {
                if (onboardingIndex < ONBOARDING_SLIDES.length - 1) {
                  setOnboardingIndex(onboardingIndex + 1);
                } else {
                  setCurrentScreen('signin');
                }
              }}
            >
              <Text style={styles.onboardingNextText}>
                {onboardingIndex === ONBOARDING_SLIDES.length - 1 ? 'Get Started' : 'Next'}
              </Text>
              <View style={styles.onboardingArrowCircle}>
                <Text style={{ color: COLORS.white, fontSize: 14 }}>→</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: SIGN IN (FIGMA AUTH FLOW)
  // ==========================================
  if (currentScreen === 'signin') {
    return (
      <SafeAreaView style={styles.authContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        {statusMessage && (
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>{statusMessage}</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.authScroll}>
          {/* Logo Header */}
          <View style={styles.authLogoHeader}>
            <View style={styles.authLogoIcon}>
              <Text style={{ fontSize: 32 }}>🎟️</Text>
            </View>
            <Text style={styles.authBrandText}>EventHub</Text>
          </View>

          <Text style={styles.authTitle}>Sign in</Text>

          {/* Email Input */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>✉️</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="abc@email.com"
              placeholderTextColor="#747688"
              value={authEmail}
              onChangeText={setAuthEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>🔒</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="Your password"
              placeholderTextColor="#747688"
              value={authPassword}
              onChangeText={setAuthPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={{ fontSize: 16 }}>{showPassword ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View>

          {/* Remember Me & Forgot Password */}
          <View style={styles.rememberRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Switch
                value={rememberMe}
                onValueChange={setRememberMe}
                trackColor={{ false: '#E0E0E0', true: COLORS.primary }}
                thumbColor={COLORS.white}
              />
              <Text style={styles.rememberText}>Remember Me</Text>
            </View>
            <TouchableOpacity onPress={() => setCurrentScreen('forgot')}>
              <Text style={styles.forgotText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          {/* Sign In Button (Figma Button with Circle Arrow) */}
          <TouchableOpacity
            style={styles.authPrimaryBtn}
            activeOpacity={0.88}
            onPress={handleSignIn}
          >
            <Text style={styles.authPrimaryBtnText}>SIGN IN</Text>
            <View style={styles.authBtnArrow}>
              <Text style={{ color: COLORS.white, fontSize: 16 }}>→</Text>
            </View>
          </TouchableOpacity>

          {/* OR Divider */}
          <View style={styles.orRow}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>

          {/* Social Logins */}
          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => {
              setCurrentScreen('main');
              showToast('Logged in with Google');
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 10 }}>🌐</Text>
            <Text style={styles.socialBtnText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => {
              setCurrentScreen('main');
              showToast('Logged in with Facebook');
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 10 }}>📘</Text>
            <Text style={styles.socialBtnText}>Login with Facebook</Text>
          </TouchableOpacity>

          {/* Switch to Sign Up */}
          <View style={styles.authFooterRow}>
            <Text style={styles.footerPrompt}>Don’t have an account? </Text>
            <TouchableOpacity onPress={() => setCurrentScreen('signup')}>
              <Text style={styles.footerLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: SIGN UP (FIGMA AUTH FLOW)
  // ==========================================
  if (currentScreen === 'signup') {
    return (
      <SafeAreaView style={styles.authContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        {statusMessage && (
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>{statusMessage}</Text>
          </View>
        )}

        <ScrollView contentContainerStyle={styles.authScroll}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.authBackBtn}
            onPress={() => setCurrentScreen('signin')}
          >
            <Text style={{ fontSize: 22, color: COLORS.heading }}>←</Text>
          </TouchableOpacity>

          <Text style={styles.authTitle}>Sign up</Text>

          {/* Full Name */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>👤</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="Full name"
              placeholderTextColor="#747688"
              value={authName}
              onChangeText={setAuthName}
            />
          </View>

          {/* Email */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>✉️</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="abc@email.com"
              placeholderTextColor="#747688"
              value={authEmail}
              onChangeText={setAuthEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>🔒</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="Your password"
              placeholderTextColor="#747688"
              value={authPassword}
              onChangeText={setAuthPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Text style={{ fontSize: 16 }}>{showPassword ? '👁️' : '🙈'}</Text>
            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>🔒</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="Confirm password"
              placeholderTextColor="#747688"
              value={authConfirmPass}
              onChangeText={setAuthConfirmPass}
              secureTextEntry={!showPassword}
            />
          </View>

          {/* Sign Up Button */}
          <TouchableOpacity
            style={styles.authPrimaryBtn}
            activeOpacity={0.88}
            onPress={handleSignUp}
          >
            <Text style={styles.authPrimaryBtnText}>SIGN UP</Text>
            <View style={styles.authBtnArrow}>
              <Text style={{ color: COLORS.white, fontSize: 16 }}>→</Text>
            </View>
          </TouchableOpacity>

          {/* OR Divider */}
          <View style={styles.orRow}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>

          {/* Social Logins */}
          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => {
              setCurrentScreen('main');
              showToast('Signed up with Google');
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 10 }}>🌐</Text>
            <Text style={styles.socialBtnText}>Login with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialBtn}
            onPress={() => {
              setCurrentScreen('main');
              showToast('Signed up with Facebook');
            }}
          >
            <Text style={{ fontSize: 18, marginRight: 10 }}>📘</Text>
            <Text style={styles.socialBtnText}>Login with Facebook</Text>
          </TouchableOpacity>

          {/* Switch to Sign In */}
          <View style={styles.authFooterRow}>
            <Text style={styles.footerPrompt}>Already have an account? </Text>
            <TouchableOpacity onPress={() => setCurrentScreen('signin')}>
              <Text style={styles.footerLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: VERIFICATION OTP
  // ==========================================
  if (currentScreen === 'verification') {
    return (
      <SafeAreaView style={styles.authContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={{ padding: 24 }}>
          <TouchableOpacity
            style={styles.authBackBtn}
            onPress={() => setCurrentScreen('signup')}
          >
            <Text style={{ fontSize: 22, color: COLORS.heading }}>←</Text>
          </TouchableOpacity>

          <Text style={styles.authTitle}>Verification</Text>
          <Text style={styles.authSubtitle}>
            We've sent you the verification code on {authEmail}
          </Text>

          {/* 4 Digit Boxes */}
          <View style={styles.otpRow}>
            {otpCode.map((digit, i) => (
              <View key={i} style={styles.otpBox}>
                <Text style={styles.otpDigitText}>{digit}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.authPrimaryBtn}
            onPress={handleVerifyOtp}
          >
            <Text style={styles.authPrimaryBtnText}>CONTINUE</Text>
            <View style={styles.authBtnArrow}>
              <Text style={{ color: COLORS.white, fontSize: 16 }}>→</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.resendRow}>
            <Text style={{ color: COLORS.body }}>Re-send code in </Text>
            <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>0:20</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: FORGOT / RESET PASSWORD
  // ==========================================
  if (currentScreen === 'forgot') {
    return (
      <SafeAreaView style={styles.authContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={{ padding: 24 }}>
          <TouchableOpacity
            style={styles.authBackBtn}
            onPress={() => setCurrentScreen('signin')}
          >
            <Text style={{ fontSize: 22, color: COLORS.heading }}>←</Text>
          </TouchableOpacity>

          <Text style={styles.authTitle}>Resset Password</Text>
          <Text style={styles.authSubtitle}>
            Please enter your email address to request a password reset
          </Text>

          <View style={styles.authInputWrapper}>
            <Text style={styles.authInputIcon}>✉️</Text>
            <TextInput
              style={styles.authTextInput}
              placeholder="abc@email.com"
              placeholderTextColor="#747688"
              value={authEmail}
              onChangeText={setAuthEmail}
            />
          </View>

          <TouchableOpacity
            style={styles.authPrimaryBtn}
            onPress={() => {
              showToast('Password reset link sent to your email!');
              setCurrentScreen('signin');
            }}
          >
            <Text style={styles.authPrimaryBtnText}>SEND</Text>
            <View style={styles.authBtnArrow}>
              <Text style={{ color: COLORS.white, fontSize: 16 }}>→</Text>
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // ==========================================
  // SCREEN: MAIN APPLICATION (EXPLORE / EVENTS / MAP / PROFILE)
  // ==========================================
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* TOAST NOTIFICATION */}
      {statusMessage && (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{statusMessage}</Text>
        </View>
      )}

      {/* ================= TAB 1: EXPLORE / HOME (NODE 704-7854 / 704-7880) ================= */}
      {currentTab === 'explore' && (
        <View style={{ flex: 1 }}>
          {/* HEADER */}
          <View style={styles.topHeader}>
            <View style={styles.headerBar}>
              <TouchableOpacity
                onPress={() => setShowDrawer(true)}
                style={styles.headerIconButton}
                activeOpacity={0.7}
              >
                <Text style={{ fontSize: 22, color: COLORS.white }}>☰</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.locationSelector}
                onPress={() => setShowLocationModal(true)}
                activeOpacity={0.7}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={styles.locationSubText}>Current Location</Text>
                  <Text style={styles.locationDropdownArrow}> ▼</Text>
                </View>
                <Text style={styles.locationMainText}>{selectedLocation}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.notificationButton}
                onPress={() => setShowNotificationModal(true)}
                activeOpacity={0.7}
              >
                <Text style={{ fontSize: 18 }}>🔔</Text>
                <View style={styles.notificationDot} />
              </TouchableOpacity>
            </View>

            {/* SEARCH BAR & FILTER BUTTON */}
            <View style={styles.searchBarRow}>
              <View style={styles.searchInputContainer}>
                <Text style={styles.searchMagnifier}>🔍</Text>
                <TextInput
                  style={styles.searchInputField}
                  placeholder="Search..."
                  placeholderTextColor="#9D9898"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => setSearchQuery('')}>
                    <Text style={{ color: '#888', marginRight: 8, fontSize: 14 }}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity
                style={styles.filterButton}
                onPress={() => setShowFilterModal(true)}
                activeOpacity={0.8}
              >
                <Text style={styles.filterButtonIcon}>⚡</Text>
                <Text style={styles.filterButtonText}>Filters</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* CATEGORIES PILLS (FIGMA) */}
          <View style={styles.categoryContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryPill,
                      { backgroundColor: cat.bg },
                      isSelected && styles.categoryPillSelected,
                    ]}
                    onPress={() => {
                      setSelectedCategory(isSelected ? null : cat.id);
                      showToast(isSelected ? 'Showing All Categories' : `Filtered by ${cat.name}`);
                    }}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.categoryPillIcon}>{cat.icon}</Text>
                    <Text style={styles.categoryPillText}>{cat.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* MAIN SCROLL CONTENT */}
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.mainScrollContent}>
            {/* UPCOMING EVENTS ROW */}
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionMainTitle}>Upcoming Events</Text>
              <TouchableOpacity onPress={() => setShowAllEventsModal(true)}>
                <Text style={styles.seeAllLink}>See All ›</Text>
              </TouchableOpacity>
            </View>

            {filteredUpcoming.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={{ fontSize: 32 }}>🔍</Text>
                <Text style={styles.emptyText}>No events found</Text>
              </View>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalEventsScroll}>
                {filteredUpcoming.map((item) => {
                  const isBookmarked = bookmarkedIds.includes(item.id);
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.upcomingCard}
                      activeOpacity={0.92}
                      onPress={() => setSelectedEvent(item)}
                    >
                      <View style={styles.cardImageWrapper}>
                        <Image source={{ uri: item.image }} style={styles.upcomingCardImage} />
                        <View style={styles.cardDateBadge}>
                          <Text style={styles.dateBadgeDay}>{item.dateDay}</Text>
                          <Text style={styles.dateBadgeMonth}>{item.dateMonth}</Text>
                        </View>
                        <TouchableOpacity
                          style={styles.cardBookmarkBtn}
                          onPress={() => toggleBookmark(item.id)}
                        >
                          <Text style={{ fontSize: 14 }}>{isBookmarked ? '❤️' : '🤍'}</Text>
                        </TouchableOpacity>
                      </View>

                      <View style={styles.attendeesRow}>
                        <View style={styles.avatarOverlapContainer}>
                          {item.attendeeAvatars.map((av, idx) => (
                            <Image
                              key={idx}
                              source={{ uri: av }}
                              style={[styles.attendeeAvatar, { marginLeft: idx === 0 ? 0 : -8 }]}
                            />
                          ))}
                        </View>
                        <Text style={styles.attendeesCountText}>+{item.attendeesCount} Going</Text>
                      </View>

                      <Text style={styles.cardTitleText} numberOfLines={1}>{item.title}</Text>
                      <View style={styles.cardLocationRow}>
                        <Text style={styles.cardPinIcon}>📍</Text>
                        <Text style={styles.cardLocationText} numberOfLines={1}>{item.address}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            )}

            {/* INVITE FRIENDS BANNER */}
            <View style={styles.inviteBanner}>
              <View style={styles.inviteContent}>
                <Text style={styles.inviteTitle}>Invite your friends</Text>
                <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
                <TouchableOpacity
                  style={styles.inviteBtn}
                  activeOpacity={0.85}
                  onPress={() => setShowInviteModal(true)}
                >
                  <Text style={styles.inviteBtnText}>INVITE</Text>
                </TouchableOpacity>
              </View>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&auto=format&fit=crop&q=80' }}
                style={styles.inviteBannerImage}
              />
            </View>

            {/* NEARBY YOU ROW */}
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionMainTitle}>Nearby You</Text>
              <TouchableOpacity onPress={() => setShowAllEventsModal(true)}>
                <Text style={styles.seeAllLink}>See All ›</Text>
              </TouchableOpacity>
            </View>

            {filteredNearby.map((item) => {
              const isBookmarked = bookmarkedIds.includes(item.id);
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.nearbyCard}
                  activeOpacity={0.92}
                  onPress={() => setSelectedEvent(item)}
                >
                  <Image source={{ uri: item.image }} style={styles.nearbyThumbnail} />
                  <View style={styles.nearbyInfo}>
                    <Text style={styles.nearbyDateText}>{item.fullDate} • {item.time.split(',')[1] || item.time}</Text>
                    <Text style={styles.nearbyTitleText} numberOfLines={2}>{item.title}</Text>
                    <View style={styles.cardLocationRow}>
                      <Text style={styles.cardPinIcon}>📍</Text>
                      <Text style={styles.cardLocationText} numberOfLines={1}>{item.address}</Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.nearbyBookmark}
                    onPress={() => toggleBookmark(item.id)}
                  >
                    <Text style={{ fontSize: 16 }}>{isBookmarked ? '❤️' : '🤍'}</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* ================= TAB 2: MY EVENTS & TICKETS ================= */}
      {currentTab === 'events' && (
        <View style={styles.tabViewWrapper}>
          <View style={styles.simpleHeader}>
            <Text style={styles.simpleHeaderTitle}>My Events & Tickets</Text>
          </View>
          <View style={styles.segmentedContainer}>
            <TouchableOpacity
              style={[styles.segmentBtn, eventsTab === 'upcoming' && styles.segmentBtnActive]}
              onPress={() => setEventsTab('upcoming')}
            >
              <Text style={[styles.segmentText, eventsTab === 'upcoming' && styles.segmentTextActive]}>
                Upcoming ({bookedTickets.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.segmentBtn, eventsTab === 'past' && styles.segmentBtnActive]}
              onPress={() => setEventsTab('past')}
            >
              <Text style={[styles.segmentText, eventsTab === 'past' && styles.segmentTextActive]}>
                Past Events (0)
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {eventsTab === 'upcoming' ? (
              bookedTickets.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={{ fontSize: 40, marginBottom: 10 }}>🎫</Text>
                  <Text style={styles.emptyText}>No tickets yet. Book an event on Explore!</Text>
                </View>
              ) : (
                bookedTickets.map((t, index) => (
                  <View key={index} style={styles.bookedTicketCard}>
                    <Image source={{ uri: t.event.image }} style={styles.bookedTicketImg} />
                    <View style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 10 }}>
                      <Text style={styles.bookedTicketCode}>{t.code}</Text>
                      <Text style={styles.bookedTicketTitle} numberOfLines={1}>{t.event.title}</Text>
                      <Text style={styles.bookedTicketDate}>📅 {t.event.fullDate}</Text>
                      <Text style={styles.bookedTicketTotal}>Total: ${t.totalPrice} ({t.quantity} Tickets)</Text>
                    </View>
                    <TouchableOpacity
                      style={styles.bookedTicketQrBtn}
                      onPress={() => {
                        setLastTicket(t);
                        setShowSuccessModal(true);
                      }}
                    >
                      <Text style={{ fontSize: 20 }}>📲</Text>
                      <Text style={{ fontSize: 10, color: COLORS.primary, fontWeight: 'bold' }}>QR Pass</Text>
                    </TouchableOpacity>
                  </View>
                ))
              )
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={{ fontSize: 32 }}>⏳</Text>
                <Text style={styles.emptyText}>You haven't attended any past events.</Text>
              </View>
            )}
          </ScrollView>
        </View>
      )}

      {/* ================= TAB 3: INTERACTIVE MAP ================= */}
      {currentTab === 'map' && (
        <View style={styles.tabViewWrapper}>
          <View style={styles.simpleHeader}>
            <Text style={styles.simpleHeaderTitle}>Event Locations Map</Text>
          </View>
          <View style={styles.mapCanvas}>
            <View style={styles.mapStreet1} />
            <View style={styles.mapStreet2} />
            <View style={styles.mapGridLine1} />
            <View style={styles.mapGridLine2} />

            {INITIAL_EVENTS.slice(0, 4).map((e, idx) => (
              <TouchableOpacity
                key={e.id}
                style={[
                  styles.mapPin,
                  {
                    top: 100 + idx * 75,
                    left: 40 + ((idx * 65) % (width - 120)),
                  },
                ]}
                onPress={() => setSelectedEvent(e)}
              >
                <Text style={{ fontSize: 24 }}>📍</Text>
                <View style={styles.mapPinBadge}>
                  <Text style={styles.mapPinText} numberOfLines={1}>{e.title.split(' ')[0]}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.mapBottomHint}>
            <Text style={{ fontSize: 14, fontWeight: 'bold', color: COLORS.heading }}>
              Tap any map pin to preview event details
            </Text>
          </View>
        </View>
      )}

      {/* ================= TAB 4: PROFILE ================= */}
      {currentTab === 'profile' && (
        <View style={styles.tabViewWrapper}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, alignItems: 'center' }}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' }}
              style={styles.profileAvatarLarge}
            />
            <Text style={styles.profileNameLarge}>{currentUser.name}</Text>
            <Text style={styles.profileEmailLarge}>{currentUser.email}</Text>

            <View style={styles.profileStatsRow}>
              <View style={styles.profileStatItem}>
                <Text style={styles.profileStatNumber}>350</Text>
                <Text style={styles.profileStatLabel}>Following</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStatItem}>
                <Text style={styles.profileStatNumber}>346</Text>
                <Text style={styles.profileStatLabel}>Followers</Text>
              </View>
              <View style={styles.profileStatDivider} />
              <View style={styles.profileStatItem}>
                <Text style={styles.profileStatNumber}>{bookmarkedIds.length}</Text>
                <Text style={styles.profileStatLabel}>Bookmarks</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.editProfileBtn}
              onPress={() => showToast('Profile editor saved!')}
            >
              <Text style={styles.editProfileBtnText}>✏️ Edit Profile</Text>
            </TouchableOpacity>

            <View style={styles.profileAboutCard}>
              <Text style={styles.profileSectionHeader}>About Me</Text>
              <Text style={styles.profileAboutText}>
                Passionate event organizer, indie concert enthusiast, and traveler based in New York.
                Looking to connect with fellow musicians and tech creators!
              </Text>

              <Text style={[styles.profileSectionHeader, { marginTop: 16 }]}>Interest</Text>
              <View style={styles.profileTagsRow}>
                {['Games Online', 'Concerts', 'Music', 'Art Exhibitions', 'Tech'].map((tag, i) => (
                  <View key={i} style={styles.profileTagBadge}>
                    <Text style={styles.profileTagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Logout Button in Profile */}
            <TouchableOpacity
              style={styles.logoutBtn}
              onPress={handleSignOut}
            >
              <Text style={styles.logoutBtnText}>🚪 Sign Out</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      {/* ================= BOTTOM TAB BAR ================= */}
      <View style={styles.figmaTabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentTab('explore')}>
          <Text style={[styles.tabIcon, currentTab === 'explore' && styles.tabIconActive]}>🧭</Text>
          <Text style={[styles.tabLabel, currentTab === 'explore' && styles.tabLabelActive]}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentTab('events')}>
          <Text style={[styles.tabIcon, currentTab === 'events' && styles.tabIconActive]}>🎟️</Text>
          <Text style={[styles.tabLabel, currentTab === 'events' && styles.tabLabelActive]}>Events</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItemCenter}
          onPress={() => setShowFilterModal(true)}
          activeOpacity={0.85}
        >
          <View style={styles.tabCenterButton}>
            <Text style={styles.tabCenterIcon}>＋</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentTab('map')}>
          <Text style={[styles.tabIcon, currentTab === 'map' && styles.tabIconActive]}>🗺️</Text>
          <Text style={[styles.tabLabel, currentTab === 'map' && styles.tabLabelActive]}>Map</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setCurrentTab('profile')}>
          <Text style={[styles.tabIcon, currentTab === 'profile' && styles.tabIconActive]}>👤</Text>
          <Text style={[styles.tabLabel, currentTab === 'profile' && styles.tabLabelActive]}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* ================= MODAL: EVENT DETAILS (FIGMA 704-7880) ================= */}
      <Modal visible={!!selectedEvent && !showCheckoutModal} animationType="slide" transparent={false}>
        {selectedEvent && (
          <SafeAreaView style={styles.eventDetailContainer}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.detailHeroContainer}>
                <Image source={{ uri: selectedEvent.image }} style={styles.detailHeroImage} />
                <TouchableOpacity
                  style={styles.detailBackBtn}
                  onPress={() => setSelectedEvent(null)}
                >
                  <Text style={styles.detailBackIcon}>←</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.detailBookmarkBtn}
                  onPress={() => toggleBookmark(selectedEvent.id)}
                >
                  <Text style={{ fontSize: 18 }}>{bookmarkedIds.includes(selectedEvent.id) ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.detailFloatCard}>
                <View style={styles.floatAttendeesRow}>
                  <View style={styles.avatarOverlapContainer}>
                    {selectedEvent.attendeeAvatars.map((av, index) => (
                      <Image
                        key={index}
                        source={{ uri: av }}
                        style={[styles.attendeeAvatar, { marginLeft: index === 0 ? 0 : -8 }]}
                      />
                    ))}
                  </View>
                  <Text style={styles.detailAttendeesCount}>+{selectedEvent.attendeesCount} Going</Text>
                  <TouchableOpacity
                    style={styles.detailInviteBtn}
                    onPress={() => setShowInviteModal(true)}
                  >
                    <Text style={styles.detailInviteBtnText}>Invite</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.detailContentBody}>
                <Text style={styles.detailTitle}>{selectedEvent.title}</Text>

                <TouchableOpacity
                  style={styles.detailInfoRow}
                  onPress={() => showToast('Date added to calendar!')}
                >
                  <View style={styles.detailIconBox}>
                    <Text style={{ fontSize: 20 }}>📅</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.detailRowMain}>{selectedEvent.fullDate}</Text>
                    <Text style={styles.detailRowSub}>{selectedEvent.time}</Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.detailInfoRow}
                  onPress={() => {
                    setSelectedEvent(null);
                    setCurrentTab('map');
                  }}
                >
                  <View style={styles.detailIconBox}>
                    <Text style={{ fontSize: 20 }}>📍</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.detailRowMain}>{selectedEvent.location}</Text>
                    <Text style={styles.detailRowSub}>{selectedEvent.address}</Text>
                  </View>
                  <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Map ›</Text>
                </TouchableOpacity>

                <View style={styles.detailInfoRow}>
                  <Image source={{ uri: selectedEvent.organizerAvatar }} style={styles.organizerAvatarImg} />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.detailRowMain}>{selectedEvent.organizer}</Text>
                    <Text style={styles.detailRowSub}>{selectedEvent.organizerRole}</Text>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.followBtn,
                      followedOrganizers.includes(selectedEvent.organizer) && styles.followBtnActive,
                    ]}
                    onPress={() => toggleFollowOrganizer(selectedEvent.organizer)}
                  >
                    <Text
                      style={[
                        styles.followBtnText,
                        followedOrganizers.includes(selectedEvent.organizer) && styles.followBtnTextActive,
                      ]}
                    >
                      {followedOrganizers.includes(selectedEvent.organizer) ? 'Following' : 'Follow'}
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.aboutTitle}>About Event</Text>
                <Text style={styles.aboutParagraph} numberOfLines={isReadMore ? undefined : 3}>
                  {selectedEvent.about}
                </Text>
                <TouchableOpacity onPress={() => setIsReadMore(!isReadMore)}>
                  <Text style={styles.readMoreLink}>{isReadMore ? 'Read Less' : 'Read More...'}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>

            <View style={styles.detailBottomSticky}>
              <TouchableOpacity
                style={styles.buyTicketButton}
                activeOpacity={0.88}
                onPress={() => handleOpenCheckout(selectedEvent)}
              >
                <Text style={styles.buyTicketButtonText}>
                  BUY TICKET {selectedEvent.priceLabel}
                </Text>
                <View style={styles.buyArrowCircle}>
                  <Text style={{ color: COLORS.white, fontSize: 16 }}>→</Text>
                </View>
              </TouchableOpacity>
            </View>
          </SafeAreaView>
        )}
      </Modal>

      {/* ================= MODAL: CHECKOUT & TICKET SELECTION ================= */}
      <Modal visible={showCheckoutModal} animationType="slide" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.checkoutSheet}>
            <View style={styles.filterHeaderRow}>
              <Text style={styles.filterHeaderTitle}>Select Tickets</Text>
              <TouchableOpacity onPress={() => setShowCheckoutModal(false)}>
                <Text style={{ fontSize: 18, color: COLORS.body }}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.filterSectionLabel}>Ticket Tier</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
              {[
                { id: 'standard', name: 'Standard', price: selectedEvent?.price || 100 },
                { id: 'vip', name: 'VIP Pass', price: Math.round((selectedEvent?.price || 100) * 1.5) },
                { id: 'early', name: 'Early Bird', price: Math.round((selectedEvent?.price || 100) * 0.8) },
              ].map((tier) => (
                <TouchableOpacity
                  key={tier.id}
                  style={[
                    styles.tierCard,
                    ticketType === tier.id && styles.tierCardActive,
                  ]}
                  onPress={() => setTicketType(tier.id)}
                >
                  <Text style={[styles.tierTitle, ticketType === tier.id && styles.tierTitleActive]}>
                    {tier.name}
                  </Text>
                  <Text style={styles.tierPrice}>${tier.price}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterSectionLabel}>Quantity</Text>
            <View style={styles.quantityPickerRow}>
              <TouchableOpacity
                style={styles.qtyBtnCircle}
                onPress={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
              >
                <Text style={styles.qtyBtnText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyNumberText}>{ticketQuantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtnCircle}
                onPress={() => setTicketQuantity(ticketQuantity + 1)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.filterSectionLabel}>Payment Method</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
              {[
                { id: 'card', label: 'Credit Card', icon: '💳' },
                { id: 'apple', label: 'Apple Pay', icon: '🍎' },
                { id: 'google', label: 'Google Pay', icon: '🌐' },
              ].map((p) => (
                <TouchableOpacity
                  key={p.id}
                  style={[
                    styles.paymentOption,
                    selectedPayment === p.id && styles.paymentOptionActive,
                  ]}
                  onPress={() => setSelectedPayment(p.id)}
                >
                  <Text style={{ fontSize: 18 }}>{p.icon}</Text>
                  <Text style={{ fontSize: 11, fontWeight: 'bold', marginTop: 4, color: COLORS.heading }}>{p.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.checkoutFooterRow}>
              <View>
                <Text style={{ fontSize: 12, color: COLORS.body }}>Total Price</Text>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color: COLORS.primary }}>
                  ${Math.round(
                    (selectedEvent?.price || 100) *
                    (ticketType === 'vip' ? 1.5 : ticketType === 'early' ? 0.8 : 1.0) *
                    ticketQuantity
                  )}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.confirmCheckoutBtn}
                onPress={handleCompletePayment}
              >
                <Text style={styles.confirmCheckoutBtnText}>Confirm Booking →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: LOCATION SELECTOR ================= */}
      <Modal visible={showLocationModal} animationType="fade" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.dialogSheet}>
            <Text style={styles.dialogTitle}>Select Your Location</Text>
            {CITIES.map((city, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.cityOption,
                  selectedLocation === city && styles.cityOptionActive,
                ]}
                onPress={() => {
                  setSelectedLocation(city);
                  setShowLocationModal(false);
                  showToast(`Location set to ${city}`);
                }}
              >
                <Text style={{ fontSize: 16, marginRight: 10 }}>📍</Text>
                <Text style={[styles.cityText, selectedLocation === city && styles.cityTextActive]}>
                  {city}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.dialogCancelBtn}
              onPress={() => setShowLocationModal(false)}
            >
              <Text style={styles.dialogCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: NOTIFICATIONS ================= */}
      <Modal visible={showNotificationModal} animationType="slide" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.checkoutSheet}>
            <View style={styles.filterHeaderRow}>
              <Text style={styles.filterHeaderTitle}>Notifications</Text>
              <TouchableOpacity onPress={() => setShowNotificationModal(false)}>
                <Text style={{ fontSize: 18, color: COLORS.body }}>✕</Text>
              </TouchableOpacity>
            </View>

            {NOTIFICATIONS_DATA.map((n) => (
              <View key={n.id} style={styles.notificationItem}>
                <View style={styles.notificationIconCircle}>
                  <Text style={{ fontSize: 18 }}>{n.icon}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.notificationTitleText}>{n.title}</Text>
                  <Text style={styles.notificationTimeText}>{n.time}</Text>
                </View>
                {n.unread && <View style={styles.notificationUnreadDot} />}
              </View>
            ))}

            <TouchableOpacity
              style={styles.markReadBtn}
              onPress={() => {
                showToast('All marked as read');
                setShowNotificationModal(false);
              }}
            >
              <Text style={styles.markReadText}>Mark all as read</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: INVITE FRIENDS ================= */}
      <Modal visible={showInviteModal} animationType="slide" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.checkoutSheet}>
            <View style={styles.filterHeaderRow}>
              <Text style={styles.filterHeaderTitle}>Invite Friends</Text>
              <TouchableOpacity onPress={() => setShowInviteModal(false)}>
                <Text style={{ fontSize: 18, color: COLORS.body }}>✕</Text>
              </TouchableOpacity>
            </View>

            {FRIENDS_LIST.map((f) => {
              const isInvited = invitedFriends.includes(f.id);
              return (
                <TouchableOpacity
                  key={f.id}
                  style={styles.friendRow}
                  onPress={() => toggleInviteFriend(f.id)}
                >
                  <Image source={{ uri: f.avatar }} style={styles.friendAvatar} />
                  <Text style={styles.friendName}>{f.name}</Text>
                  <View style={[styles.checkCircle, isInvited && styles.checkCircleActive]}>
                    <Text style={{ color: COLORS.white, fontSize: 12 }}>{isInvited ? '✓' : ''}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity style={styles.sendInvitesBtn} onPress={handleSendInvites}>
              <Text style={styles.sendInvitesBtnText}>Send Invite ({invitedFriends.length})</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: SEE ALL EVENTS ================= */}
      <Modal visible={showAllEventsModal} animationType="slide" transparent={false}>
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.white }}>
          <View style={styles.simpleHeader}>
            <TouchableOpacity onPress={() => setShowAllEventsModal(false)} style={{ padding: 8 }}>
              <Text style={{ fontSize: 22, color: COLORS.heading }}>←</Text>
            </TouchableOpacity>
            <Text style={styles.simpleHeaderTitle}>All Events</Text>
            <View style={{ width: 32 }} />
          </View>
          <ScrollView contentContainerStyle={{ padding: 20 }}>
            {INITIAL_EVENTS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.nearbyCard}
                onPress={() => {
                  setShowAllEventsModal(false);
                  setSelectedEvent(item);
                }}
              >
                <Image source={{ uri: item.image }} style={styles.nearbyThumbnail} />
                <View style={styles.nearbyInfo}>
                  <Text style={styles.nearbyDateText}>{item.fullDate}</Text>
                  <Text style={styles.nearbyTitleText} numberOfLines={2}>{item.title}</Text>
                  <Text style={styles.cardLocationText} numberOfLines={1}>📍 {item.location}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      {/* ================= MODAL: FILTER BOTTOM SHEET ================= */}
      <Modal visible={showFilterModal} animationType="slide" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.filterSheet}>
            <View style={styles.filterHeaderRow}>
              <Text style={styles.filterHeaderTitle}>Filter</Text>
              <TouchableOpacity onPress={() => setShowFilterModal(false)}>
                <Text style={{ fontSize: 18, color: COLORS.body }}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.filterSectionLabel}>Category</Text>
              <View style={styles.filterCategoryGrid}>
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.filterCatItem,
                      selectedCategory === cat.id && styles.filterCatItemActive,
                    ]}
                    onPress={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                  >
                    <Text style={{ fontSize: 20 }}>{cat.icon}</Text>
                    <Text style={styles.filterCatItemLabel}>{cat.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.filterSectionLabel}>Time & Date</Text>
              <View style={styles.filterTimeRow}>
                {['Today', 'Tomorrow', 'This week'].map((time) => (
                  <TouchableOpacity
                    key={time}
                    style={[
                      styles.filterTimeChip,
                      selectedTimeFilter === time && styles.filterTimeChipActive,
                    ]}
                    onPress={() => setSelectedTimeFilter(time)}
                  >
                    <Text
                      style={[
                        styles.filterTimeChipText,
                        selectedTimeFilter === time && styles.filterTimeChipTextActive,
                      ]}
                    >
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.filterSectionLabel}>Location</Text>
              <TouchableOpacity
                style={styles.filterLocationBox}
                onPress={() => setShowLocationModal(true)}
              >
                <Text style={{ fontSize: 16, marginRight: 8 }}>📍</Text>
                <Text style={{ color: COLORS.heading, fontWeight: '500' }}>{selectedLocation}</Text>
              </TouchableOpacity>
            </ScrollView>

            <View style={styles.filterActionsRow}>
              <TouchableOpacity
                style={styles.filterResetBtn}
                onPress={() => {
                  setSelectedCategory(null);
                  setSelectedTimeFilter('Today');
                  setShowFilterModal(false);
                  showToast('Filter reset to default');
                }}
              >
                <Text style={styles.filterResetText}>RESET</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.filterApplyBtn}
                onPress={() => {
                  setShowFilterModal(false);
                  showToast('Filters applied!');
                }}
              >
                <Text style={styles.filterApplyText}>APPLY</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: SUCCESS TICKET WITH QR ================= */}
      <Modal visible={showSuccessModal} animationType="fade" transparent={true}>
        <View style={styles.filterOverlay}>
          <View style={styles.ticketCard}>
            <View style={styles.ticketSuccessCircle}>
              <Text style={{ fontSize: 36 }}>🎉</Text>
            </View>
            <Text style={styles.ticketSuccessTitle}>Booking Successful!</Text>
            <Text style={styles.ticketSuccessSub}>Your digital e-ticket is ready</Text>

            <View style={styles.ticketDivider} />

            <Text style={styles.ticketEventTitle}>{lastTicket?.event.title}</Text>
            <Text style={styles.ticketEventMeta}>📅 {lastTicket?.event.fullDate}</Text>
            <Text style={styles.ticketEventMeta}>📍 {lastTicket?.event.location}</Text>

            <View style={styles.qrCodeBox}>
              <Text style={styles.qrCodeAscii}>
                {"■■■■■■■  □  ■■■■■■■\n" +
                 "■ □□□ ■  □  ■ □□□ ■\n" +
                 "■ ■■■ ■  □  ■ ■■■ ■\n" +
                 "■■■■■■■  □  ■■■■■■■\n" +
                 "□□□□□□□  □  □□□□□□□\n" +
                 "■□■■□■■  ■  ■□■■□■■\n" +
                 "■■■■■■■  □  ■■■■■■■\n" +
                 "■ □□□ ■  □  ■ □□□ ■\n" +
                 "■■■■■■■  □  ■■■■■■■"}
              </Text>
              <Text style={styles.ticketCodeBadge}>{lastTicket?.code}</Text>
            </View>

            <TouchableOpacity
              style={styles.ticketDoneBtn}
              onPress={() => setShowSuccessModal(false)}
            >
              <Text style={styles.ticketDoneText}>DONE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ================= MODAL: SIDEBAR DRAWER MENU ================= */}
      <Modal visible={showDrawer} animationType="fade" transparent={true}>
        <View style={styles.drawerOverlay}>
          <View style={styles.drawerSheet}>
            <TouchableOpacity
              style={styles.drawerCloseBtn}
              onPress={() => setShowDrawer(false)}
            >
              <Text style={{ fontSize: 20, color: COLORS.body }}>✕</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.drawerProfileHeader}
              onPress={() => {
                setShowDrawer(false);
                setCurrentTab('profile');
              }}
            >
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' }}
                style={styles.drawerAvatar}
              />
              <Text style={styles.drawerName}>{currentUser.name}</Text>
              <Text style={styles.drawerEmail}>{currentUser.email}</Text>
            </TouchableOpacity>

            <View style={styles.drawerMenuList}>
              {[
                { icon: '👤', title: 'My Profile', action: () => setCurrentTab('profile') },
                { icon: '💬', title: 'Message', action: () => showToast('Opening Messages...') },
                { icon: '📅', title: 'Calendar', action: () => showToast('Syncing Calendar...') },
                { icon: '🔖', title: 'Bookmark', action: () => { setCurrentTab('explore'); showToast(`You have ${bookmarkedIds.length} bookmarked events`); } },
                { icon: '✉️', title: 'Contact Us', action: () => showToast('Contact support: help@eventhub.com') },
                { icon: '⚙️', title: 'Settings', action: () => showToast('Opening Settings...') },
                { icon: '❓', title: 'Helps & FAQs', action: () => showToast('Opening Help Center...') },
                { icon: '🚪', title: 'Sign Out', action: handleSignOut },
              ].map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.drawerMenuItem}
                  onPress={() => {
                    setShowDrawer(false);
                    item.action();
                  }}
                >
                  <Text style={styles.drawerMenuIcon}>{item.icon}</Text>
                  <Text style={styles.drawerMenuTitle}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.drawerUpgradeBox}
              onPress={() => {
                setShowDrawer(false);
                showToast('Subscribed to EventHub Pro! 🎉');
              }}
            >
              <Text style={{ fontSize: 18, marginBottom: 4 }}>👑</Text>
              <Text style={styles.drawerUpgradeTitle}>Upgrade Pro</Text>
              <Text style={styles.drawerUpgradeSub}>Upgrade for ticket discounts</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  // TOAST
  toastContainer: {
    position: 'absolute',
    top: 50,
    alignSelf: 'center',
    backgroundColor: 'rgba(18, 13, 38, 0.92)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    zIndex: 9999,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  toastText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 13,
  },
  // SPLASH
  splashLogoBox: {
    width: 100,
    height: 100,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  splashBrandTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 1,
  },
  splashBrandTagline: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
    letterSpacing: 2,
    marginTop: 6,
    marginBottom: 40,
  },
  splashStartBtn: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  splashStartBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  // ONBOARDING
  onboardingContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  onboardingTopBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  skipText: {
    fontSize: 14,
    color: COLORS.body,
    fontWeight: '500',
  },
  onboardingImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  onboardingImage: {
    width: '100%',
    height: '80%',
    borderRadius: 30,
  },
  onboardingCard: {
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 30,
    paddingTop: 36,
    paddingBottom: 40,
  },
  onboardingTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 30,
    marginBottom: 12,
  },
  onboardingDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  onboardingNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginRight: 6,
  },
  dotActive: {
    width: 22,
    backgroundColor: COLORS.white,
  },
  onboardingNextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingLeft: 18,
    paddingRight: 8,
    paddingVertical: 8,
    borderRadius: 100,
  },
  onboardingNextText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
    marginRight: 10,
  },
  onboardingArrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // AUTH (SIGN IN / SIGN UP)
  authContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  authScroll: {
    paddingHorizontal: 28,
    paddingTop: 20,
    paddingBottom: 40,
  },
  authBackBtn: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  authLogoHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  authLogoIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  authBrandText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  authTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 16,
  },
  authSubtitle: {
    fontSize: 14,
    color: COLORS.body,
    lineHeight: 22,
    marginBottom: 24,
  },
  authInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E4DFDF',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 54,
    marginBottom: 16,
    backgroundColor: COLORS.white,
  },
  authInputIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  authTextInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.heading,
  },
  rememberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  rememberText: {
    fontSize: 13,
    color: COLORS.heading,
    marginLeft: 8,
  },
  forgotText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  authPrimaryBtn: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    position: 'relative',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  authPrimaryBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  authBtnArrow: {
    position: 'absolute',
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E4DFDF',
  },
  orText: {
    marginHorizontal: 14,
    color: '#9D9898',
    fontWeight: 'bold',
    fontSize: 14,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    marginBottom: 12,
    backgroundColor: COLORS.white,
  },
  socialBtnText: {
    fontSize: 14,
    color: COLORS.heading,
    fontWeight: '600',
  },
  authFooterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  footerPrompt: {
    fontSize: 14,
    color: COLORS.body,
  },
  footerLink: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  // OTP
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 28,
  },
  otpBox: {
    width: 60,
    height: 60,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FD',
  },
  otpDigitText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  // TOP HEADER (MAIN APP)
  topHeader: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerIconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationSelector: {
    alignItems: 'center',
  },
  locationSubText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  locationDropdownArrow: {
    fontSize: 10,
    color: 'rgba(255, 255, 255, 0.75)',
  },
  locationMainText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 2,
  },
  notificationButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#02E5D0',
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 100,
    paddingHorizontal: 16,
    height: 46,
    marginRight: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  searchMagnifier: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInputField: {
    flex: 1,
    fontSize: 14,
    color: COLORS.heading,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5D56F3',
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 100,
  },
  filterButtonIcon: {
    fontSize: 14,
    marginRight: 4,
    color: COLORS.white,
  },
  filterButtonText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 13,
  },
  // CATEGORIES
  categoryContainer: {
    marginTop: 14,
    marginBottom: 6,
  },
  categoryScroll: {
    paddingHorizontal: 20,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
    marginRight: 10,
  },
  categoryPillSelected: {
    borderWidth: 2,
    borderColor: COLORS.heading,
  },
  categoryPillIcon: {
    fontSize: 15,
    marginRight: 6,
  },
  categoryPillText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // MAIN SCROLL CONTENT
  mainScrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 90,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 12,
  },
  sectionMainTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  seeAllLink: {
    fontSize: 13,
    color: COLORS.body,
  },
  // UPCOMING CARDS
  horizontalEventsScroll: {
    paddingRight: 10,
  },
  upcomingCard: {
    width: 240,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 10,
    marginRight: 16,
    shadowColor: '#505588',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardImageWrapper: {
    position: 'relative',
    height: 135,
    borderRadius: 14,
    overflow: 'hidden',
  },
  upcomingCardImage: {
    width: '100%',
    height: '100%',
  },
  cardDateBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: 'center',
  },
  dateBadgeDay: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#EB5757',
  },
  dateBadgeMonth: {
    fontSize: 10,
    color: '#EB5757',
    fontWeight: '700',
  },
  cardBookmarkBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  avatarOverlapContainer: {
    flexDirection: 'row',
  },
  attendeeAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.white,
  },
  attendeesCountText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  cardTitleText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 6,
  },
  cardLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardPinIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  cardLocationText: {
    fontSize: 12,
    color: COLORS.body,
    flex: 1,
  },
  // INVITE BANNER
  inviteBanner: {
    backgroundColor: '#D6FEFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  inviteContent: {
    flex: 1,
  },
  inviteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  inviteSubtitle: {
    fontSize: 12,
    color: COLORS.body,
    marginVertical: 4,
  },
  inviteBtn: {
    backgroundColor: '#00F8FF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  inviteBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  inviteBannerImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  // NEARBY CARDS
  nearbyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#505588',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    position: 'relative',
  },
  nearbyThumbnail: {
    width: 76,
    height: 76,
    borderRadius: 12,
  },
  nearbyInfo: {
    flex: 1,
    marginLeft: 14,
    marginRight: 24,
  },
  nearbyDateText: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 3,
  },
  nearbyTitleText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 4,
  },
  nearbyBookmark: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  // TAB VIEW GENERAL
  tabViewWrapper: {
    flex: 1,
    paddingBottom: 70,
  },
  simpleHeader: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  simpleHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  segmentedContainer: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#ECEFFF',
    borderRadius: 12,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
  },
  segmentBtnActive: {
    backgroundColor: COLORS.white,
  },
  segmentText: {
    fontSize: 13,
    color: COLORS.body,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  bookedTicketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#505588',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  bookedTicketImg: {
    width: 80,
    height: 80,
  },
  bookedTicketCode: {
    fontSize: 11,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  bookedTicketTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  bookedTicketDate: {
    fontSize: 12,
    color: COLORS.body,
  },
  bookedTicketTotal: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.heading,
    marginTop: 2,
  },
  bookedTicketQrBtn: {
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  // MAP CANVAS
  mapCanvas: {
    flex: 1,
    backgroundColor: '#E5E9EE',
    position: 'relative',
    overflow: 'hidden',
  },
  mapStreet1: {
    position: 'absolute',
    top: '30%',
    left: 0,
    right: 0,
    height: 30,
    backgroundColor: '#FFFFFF',
  },
  mapStreet2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '45%',
    width: 30,
    backgroundColor: '#FFFFFF',
  },
  mapGridLine1: {
    position: 'absolute',
    top: '60%',
    left: 0,
    right: 0,
    height: 14,
    backgroundColor: '#D0D7DE',
  },
  mapGridLine2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '20%',
    width: 14,
    backgroundColor: '#D0D7DE',
  },
  mapPin: {
    position: 'absolute',
    alignItems: 'center',
  },
  mapPinBadge: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  mapPinText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  mapBottomHint: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  // PROFILE TAB
  profileAvatarLarge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
  },
  profileNameLarge: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  profileEmailLarge: {
    fontSize: 13,
    color: COLORS.body,
    marginBottom: 16,
  },
  profileStatsRow: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 14,
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  profileStatItem: {
    alignItems: 'center',
  },
  profileStatNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  profileStatLabel: {
    fontSize: 12,
    color: COLORS.body,
  },
  profileStatDivider: {
    width: 1,
    backgroundColor: '#EEE',
    height: '100%',
  },
  editProfileBtn: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 16,
  },
  editProfileBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 13,
  },
  logoutBtn: {
    backgroundColor: '#FEECEC',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 20,
  },
  logoutBtnText: {
    color: '#EB5757',
    fontWeight: 'bold',
    fontSize: 14,
  },
  profileAboutCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
  },
  profileSectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 8,
  },
  profileAboutText: {
    fontSize: 13,
    color: COLORS.body,
    lineHeight: 20,
  },
  profileTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  profileTagBadge: {
    backgroundColor: '#ECEFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  profileTagText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '600',
  },
  // FIGMA TAB BAR
  figmaTabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F6',
    elevation: 8,
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
  },
  tabItemCenter: {
    alignItems: 'center',
    flex: 1,
    top: -15,
  },
  tabCenterButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  tabCenterIcon: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabIconActive: {
    transform: [{ scale: 1.1 }],
  },
  tabLabel: {
    fontSize: 11,
    color: COLORS.body,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  // EVENT DETAIL SCREEN
  eventDetailContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  detailHeroContainer: {
    height: 250,
    position: 'relative',
  },
  detailHeroImage: {
    width: '100%',
    height: '100%',
  },
  detailBackBtn: {
    position: 'absolute',
    top: 40,
    left: 20,
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailBackIcon: {
    fontSize: 22,
    color: COLORS.heading,
    fontWeight: 'bold',
  },
  detailBookmarkBtn: {
    position: 'absolute',
    top: 40,
    right: 20,
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailFloatCard: {
    marginHorizontal: 30,
    marginTop: -25,
    backgroundColor: COLORS.white,
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 20,
    shadowColor: '#505588',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  floatAttendeesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailAttendeesCount: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  detailInviteBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  detailInviteBtnText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailContentBody: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 90,
  },
  detailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 16,
  },
  detailInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ECEFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  detailRowMain: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  detailRowSub: {
    fontSize: 12,
    color: COLORS.body,
    marginTop: 2,
  },
  organizerAvatarImg: {
    width: 48,
    height: 48,
    borderRadius: 14,
  },
  followBtn: {
    backgroundColor: '#ECEFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  followBtnActive: {
    backgroundColor: COLORS.primary,
  },
  followBtnText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  followBtnTextActive: {
    color: COLORS.white,
  },
  aboutTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginTop: 10,
    marginBottom: 8,
  },
  aboutParagraph: {
    fontSize: 14,
    color: COLORS.body,
    lineHeight: 22,
  },
  readMoreLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginTop: 4,
    marginBottom: 16,
  },
  detailBottomSticky: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 30,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F6',
  },
  buyTicketButton: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  buyTicketButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  buyArrowCircle: {
    position: 'absolute',
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primaryDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // FILTER MODAL
  filterOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  filterSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 24,
    maxHeight: '80%',
  },
  filterHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  filterHeaderTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  filterSectionLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginTop: 12,
    marginBottom: 8,
  },
  filterCategoryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  filterCatItem: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEEF2',
    width: '22%',
  },
  filterCatItemActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#ECEFFF',
  },
  filterCatItemLabel: {
    fontSize: 11,
    color: COLORS.heading,
    marginTop: 4,
    fontWeight: '500',
  },
  filterTimeRow: {
    flexDirection: 'row',
  },
  filterTimeChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ECEEF2',
    marginRight: 10,
  },
  filterTimeChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterTimeChipText: {
    fontSize: 13,
    color: COLORS.body,
    fontWeight: '600',
  },
  filterTimeChipTextActive: {
    color: COLORS.white,
  },
  filterLocationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ECEEF2',
  },
  filterActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  filterResetBtn: {
    paddingVertical: 14,
    width: '46%',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ECEEF2',
    alignItems: 'center',
  },
  filterResetText: {
    color: COLORS.heading,
    fontWeight: 'bold',
  },
  filterApplyBtn: {
    paddingVertical: 14,
    width: '46%',
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
  },
  filterApplyText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  // CHECKOUT MODAL
  checkoutSheet: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 24,
    maxHeight: '85%',
  },
  tierCard: {
    width: '31%',
    borderWidth: 1.5,
    borderColor: '#ECEEF2',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tierCardActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#ECEFFF',
  },
  tierTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.body,
  },
  tierTitleActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  tierPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginTop: 4,
  },
  quantityPickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FD',
    borderRadius: 14,
    padding: 10,
    marginBottom: 14,
  },
  qtyBtnCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
  },
  qtyNumberText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginHorizontal: 24,
  },
  paymentOption: {
    width: '31%',
    borderWidth: 1.5,
    borderColor: '#ECEEF2',
    borderRadius: 14,
    paddingVertical: 10,
    alignItems: 'center',
  },
  paymentOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: '#ECEFFF',
  },
  checkoutFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ECEEF2',
    paddingTop: 16,
  },
  confirmCheckoutBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: 14,
  },
  confirmCheckoutBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // DIALOG SHEETS
  dialogSheet: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    alignSelf: 'center',
    width: width - 40,
    alignItems: 'center',
  },
  dialogTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.heading,
    marginBottom: 16,
  },
  cityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  cityOptionActive: {
    backgroundColor: '#ECEFFF',
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  cityText: {
    fontSize: 14,
    color: COLORS.body,
    fontWeight: '500',
  },
  cityTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  dialogCancelBtn: {
    marginTop: 16,
    paddingVertical: 8,
  },
  dialogCancelText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // NOTIFICATIONS
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  notificationIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ECEFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationTitleText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.heading,
  },
  notificationTimeText: {
    fontSize: 11,
    color: COLORS.body,
    marginTop: 2,
  },
  notificationUnreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  markReadBtn: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#ECEFFF',
  },
  markReadText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 13,
  },
  // FRIENDS
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  friendAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  friendName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.heading,
    flex: 1,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#CCC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkCircleActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  sendInvitesBtn: {
    backgroundColor: COLORS.primary,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  sendInvitesBtnText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // TICKET MODAL
  ticketCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    alignSelf: 'center',
    width: width - 40,
    alignItems: 'center',
  },
  ticketSuccessCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#ECEFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  ticketSuccessTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  ticketSuccessSub: {
    fontSize: 13,
    color: COLORS.body,
    marginBottom: 14,
  },
  ticketDivider: {
    height: 1,
    backgroundColor: '#ECEEF2',
    width: '100%',
    marginBottom: 14,
  },
  ticketEventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.heading,
    textAlign: 'center',
    marginBottom: 4,
  },
  ticketEventMeta: {
    fontSize: 12,
    color: COLORS.body,
    marginBottom: 2,
  },
  qrCodeBox: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1.5,
    borderColor: '#ECEEF2',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginVertical: 16,
  },
  qrCodeAscii: {
    fontFamily: 'monospace',
    fontSize: 10,
    letterSpacing: 2,
    lineHeight: 14,
    color: COLORS.heading,
  },
  ticketCodeBadge: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 8,
  },
  ticketDoneBtn: {
    backgroundColor: COLORS.primary,
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  ticketDoneText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  // DRAWER MENU
  drawerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawerSheet: {
    width: '78%',
    height: '100%',
    backgroundColor: COLORS.white,
    padding: 24,
  },
  drawerCloseBtn: {
    alignSelf: 'flex-end',
    padding: 6,
  },
  drawerProfileHeader: {
    marginBottom: 20,
  },
  drawerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 10,
  },
  drawerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  drawerEmail: {
    fontSize: 12,
    color: COLORS.body,
  },
  drawerMenuList: {
    flex: 1,
  },
  drawerMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  drawerMenuIcon: {
    fontSize: 18,
    marginRight: 14,
  },
  drawerMenuTitle: {
    fontSize: 15,
    color: COLORS.heading,
    fontWeight: '500',
  },
  drawerUpgradeBox: {
    backgroundColor: '#ECEFFF',
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
  },
  drawerUpgradeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  drawerUpgradeSub: {
    fontSize: 11,
    color: COLORS.body,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.body,
    marginTop: 8,
  },
});
