
// assets/navbarStyles.js
export const navbarStyles = {
  // Root nav
  nav: "sticky top-0 z-50 transition-all duration-300",
  scrolledNav: "bg-white shadow-lg",
  unscrolledNav: "bg-white",
  // Container
  container: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
  innerContainer: "flex justify-between items-center h-16",
  // Logo
  logo: "flex items-center font-bold text-xl text-gray-800",
  logoIcon: "text-orange-600 text-2xl mr-2",
  // Desktop Nav
  desktopNav: "hidden md:flex items-center space-x-8",
  navItem: "text-gray-600 hover:text-orange-600 px-3 py-2 text-sm font-medium",
  // Desktop Auth Buttons
  loginBtn: "bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl",
  logoutBtn: "bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl",
  // Hamburger (mobile toggle)
  hamburger: "md:hidden flex items-center text-gray-700 focus:outline-none",
  // Mobile Overlay & Panel
  mobileOverlay: "fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden",
  mobilePanel: "fixed top-0 left-0 w-3/4 max-w-xs h-full bg-white shadow-lg p-6 flex flex-col",
  // Mobile Header
  mobileHeader: "flex justify-between items-center mb-8",
  // Mobile Menu
  mobileMenu: "flex flex-col space-y-6",
  mobileItem: "text-gray-700 hover:text-orange-600 font-medium",
  // Mobile Auth Button
  mobileLoginBtn: "bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium text-center shadow-md",
  mobileLogoutBtn: "bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium text-center shadow-md",
};

// assets/landingPageDummyStyles.js
export const landingPageDummyStyles = {
  heroSection: "relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-16 pb-20 lg:pt-24 lg:pb-28",
  heroOverlay: "absolute inset-0 bg-gradient-to-r from-orange-500/10 to-blue-500/10",
  heroContainer: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  heroTitle: "text-4xl md:text-6xl font-bold text-white mb-6 leading-tight",
  heroGradientText: "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-400",
  heroSubtitle: "text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed",
  heroButtonsContainer: "flex flex-col sm:flex-row justify-center gap-4 mb-16",
  heroButtonPrimary: "group bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-2xl hover:shadow-orange-500/25 hover:scale-105 flex items-center justify-center",
  heroButtonSecondary: "group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 hover:scale-105 flex items-center justify-center",
  statsWrapper: "bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20",
  sectionWrapper: "py-20",
  sectionWhite: "bg-white",
  sectionGray: "bg-gray-50",
  sectionTitle: "text-4xl font-bold text-gray-900 mb-4 text-center",
  sectionSubtitle: "text-xl text-gray-600 max-w-3xl mx-auto text-center",
  grid3: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
  grid4: "grid md:grid-cols-2 lg:grid-cols-4 gap-8",
  driverCard: "bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1",
  driverIconWrapper: "w-20 h-20 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4",
  driverName: "text-lg font-bold text-gray-800 mb-2",
  driverRatingWrapper: "flex items-center justify-center mb-2",
  driverDetails: "space-y-2 text-sm text-gray-600",
  workflowStep: "text-center transition-all duration-500",
  workflowIconWrapper: "relative mb-6",
  workflowIconCircle: "w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto shadow-lg",
  workflowNumberBadge: "absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm",
  workflowTitle: "text-xl font-bold text-gray-800 mb-3",
  workflowDescription: "text-gray-600 leading-relaxed",
  vehicleCard: "bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-orange-200 group text-center",
  vehicleIconWrapper: "w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300",
  vehicleName: "text-xl font-bold text-gray-800 mb-2",
  vehicleCapacity: "text-gray-600 text-sm mb-3",
  vehicleBest: "text-gray-500 text-sm mb-3",
  vehiclePrice: "text-orange-600 font-semibold",
  driverFeatureCard: "group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-orange-200 transform hover:-translate-y-2",
  driverFeatureOverlay: "absolute inset-0 bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
  driverFeatureIconWrapper: "w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300",
  driverFeatureTitle: "text-xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors duration-300",
  driverFeatureDescription: "text-gray-600 leading-relaxed",
};

// assets/bookingFormStyles.js
export const bookingFormStyles = {
  wrapper: "min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 overflow-hidden relative p-20 -mt-40",
  container: "relative z-10 flex items-center justify-center -mt-4 p-4",
  inner: "w-full max-w-7xl mx-auto",
  currentStep1: "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
  // Hero Content (Left)
  heroWrapper: "text-center lg:text-left",
  heroIcon: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-6 shadow-2xl",
  heroTitle: "text-4xl md:text-6xl font-bold text-white mb-6 leading-tight",
  heroHighlight: "bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent block",
  heroText: "text-xl text-slate-300 mb-8 leading-relaxed",
  // Features
  featureGrid: "grid grid-cols-2 gap-4 mb-8",
  featureCard: "flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10",
  featureIcon: "text-blue-400 text-lg flex-shrink-0",
  featureText: "text-white text-sm font-medium",
  // Trust Indicators
  trustWrapper: "flex items-center justify-center lg:justify-start space-x-6",
  trustContainer: "text-center",
  trustNumber: "text-2xl font-bold text-white",
  trustLabel: "text-sm text-slate-400",
  trustDivider: "w-px h-12 bg-white/20",
  ratingWrapper: "flex items-center justify-center space-x-1",
  ratingIcon: "text-yellow-400 text-sm",
  ratingText: "text-white text-sm ml-2",
  // Form Card (Right)
  formCardWrapper: "bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl -mt-12 mb-20 relative",
  formCard: "relative z-10 space-y-6",
  formCardGlow: "absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-xl",
  formHeader: "text-center mb-8",
  formTitle: "text-2xl font-bold text-white text-center mb-2",
  formSubtitle: "text-slate-300 text-center mb-8",
  // Form Elements
  formGroup: "group",
  label: "block text-sm font-medium text-slate-300 mb-2",
  inputWrapper: "relative",
  input: "w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm",
  inputHover: "absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
  inputHoverDest: "absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
  // Dropdown
  dropdownBtn: "w-full pl-4 pr-10 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm flex items-center justify-between group-hover:bg-white/20",
  dropdownMenu: "absolute z-50 mt-2 w-full bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden",
  dropdownItem: "w-full px-4 py-4 text-left hover:bg-white/10 transition-colors duration-200 flex items-center space-x-3 border-b border-white/10 last:border-b-0 text-white",
  // Date & Time grid
  dateTimeGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4",
  dateTimeInput: "w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm",
  timeInput: "w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm", 
  // Buttons
  actionWrapper: "flex flex-col sm:flex-row gap-4 pt-4",
  actionBtn: "w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg disabled:opacity-50",
  actionLoading: "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
  confirmBtn: "w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold py-4 px-8 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg disabled:opacity-50",
  estimateCard: "bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl text-center",
  estimateIcon: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl mb-6 shadow-2xl",
  estimateTitle: "text-3xl font-bold text-white mb-4",
  estimatePrice: "text-5xl font-bold text-green-400 mb-2",
  estimateNote: "text-slate-300 mb-8",
  estimateBreakdown: "bg-white/5 rounded-2xl p-6 mb-8",
  breakdownRow: "flex justify-between items-center text-slate-300 mb-2",
  breakdownTotal: "border-t border-white/20 pt-2 flex justify-between items-center text-white font-bold",
  confirmedCard: "bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl",
  confirmedIcon: "text-green-400 text-5xl mx-auto mb-6",
  confirmedTitle: "text-4xl font-bold text-white mb-4",
  confirmedText: "text-xl text-slate-300 mb-8",
  confirmedInfo: "bg-white/5 rounded-2xl p-6 space-y-3",
  confirmedRow: "flex justify-between text-slate-300",
  confirmedRowHighlight: "text-green-400 font-bold"
};


// assets/loginStyles.js
export const loginStyles = {
  page: "w-full h-screen flex items-center justify-center bg-gradient-to-r from-[#0f172a] via-[#1e1b4b] to-[#312e81] px-4",
  backLink: "absolute top-6 left-6 flex items-center text-slate-300 hover:text-green-300 transition-colors text-sm sm:text-base",
  toast: "fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg flex items-center shadow-lg animate-bounce z-50",
  loginCard: "w-full max-w-md bg-black/40 backdrop-blur-xl rounded-2xl shadow-xl p-8 sm:p-10 border border-white/10",
  logoContainer: "flex justify-center mb-6",
  logoOuter: "w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg",
  logoInner: "w-14 h-14 bg-black rounded-full flex items-center justify-center",
  logoIcon: "text-green-300 text-2xl",
  title: "text-center text-2xl sm:text-3xl font-extrabold text-white mb-6",
  form: "space-y-6",
  inputContainer: "relative flex items-center bg-gray-800/70 rounded-lg shadow-sm border border-transparent focus-within:border-green-400",
  inputIcon: "absolute left-3 text-green-300 text-lg",
  input: "w-full pl-10 pr-3 py-3 rounded-lg bg-transparent text-white placeholder-slate-400 focus:outline-none",
  passwordInput: "w-full pl-10 pr-10 py-3 rounded-lg bg-transparent text-white placeholder-slate-400 focus:outline-none",
  toggleButton: "absolute right-3 text-slate-400 hover:text-green-300 transition-colors",
  rememberContainer: "flex items-center justify-between",
  rememberLabel: "flex items-center gap-2 text-slate-300 text-sm cursor-pointer",
  rememberCheckbox: "w-4 h-4 text-green-500 border-gray-600 rounded focus:ring-green-400",
  forgotLink: "text-sm text-green-400 hover:underline",
  error: "text-red-400 text-sm mt-2",
  submitButton: "w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-300 hover:to-emerald-400 text-white py-3 rounded-lg font-semibold shadow-lg transition-all",
  signupText: "mt-6 text-center text-slate-300 text-sm",
  signupLink: "text-green-400 font-semibold hover:underline",
};

// assets/signupStyles.js
export const signupStyles = {
  page: "w-full h-screen flex items-center justify-center bg-gradient-to-r from-[#0f172a] via-[#1e1b4b] to-[#312e81] px-4",
  backLink: "absolute top-6 left-6 flex items-center text-slate-300 hover:text-green-300 transition-colors text-sm sm:text-base",
  toast: "fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg flex items-center shadow-lg animate-bounce z-50",
  signupCard: "w-full max-w-md bg-black/40 backdrop-blur-xl rounded-2xl shadow-xl p-8 sm:p-10 border border-white/10",
  logoContainer: "flex justify-center mb-6",
  logoOuter: "w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg",
  logoInner: "w-14 h-14 bg-black rounded-full flex items-center justify-center",
  logoIcon: "text-green-300 text-2xl",
  title: "text-center text-2xl sm:text-3xl font-extrabold text-white mb-6",
  form: "space-y-6",
  inputContainer: "relative flex items-center bg-gray-800/70 rounded-lg shadow-sm border border-transparent focus-within:border-green-400",
  inputIcon: "absolute left-3 text-green-300 text-lg",
  input: "w-full pl-10 pr-3 py-3 rounded-lg bg-transparent text-white placeholder-slate-400 focus:outline-none",
  passwordInput: "w-full pl-10 pr-10 py-3 rounded-lg bg-transparent text-white placeholder-slate-400 focus:outline-none",
  toggleButton: "absolute right-3 text-slate-400 hover:text-green-300 transition-colors",
  error: "text-red-400 text-sm mt-2",
  termsContainer: "flex items-center justify-between",
  termsLabel: "flex items-center gap-2 text-slate-300 text-sm cursor-pointer",
  termsCheckbox: "w-4 h-4 text-green-500 border-gray-600 rounded focus:ring-green-400",
  submitButton: "w-full bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-300 hover:to-emerald-400 text-white py-3 rounded-lg font-semibold shadow-lg transition-all",
  signinText: "mt-6 text-center text-slate-300 text-sm",
  signinLink: "text-green-400 font-semibold hover:underline",
};

// assets/safetyPageStyles.js
export const safetyPageStyles = {
  // Hero Section
  heroSection: "relative min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 flex items-center justify-center overflow-hidden",
  heroOverlay: "absolute inset-0 bg-black bg-opacity-40",
  heroContainer: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  heroTitle: "text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight",
  heroGradientText: "bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent",
  heroSubtitle: "text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed mb-12",
  heroButtonsContainer: "flex flex-col sm:flex-row gap-6 justify-center mb-16",
  heroButtonPrimary: "group bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-bold py-4 px-8 rounded-xl hover:from-emerald-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center",
  heroButtonSecondary: "group border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center",
  statsWrapper: "bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20",
  // Section Wrappers
  sectionWrapper: "py-20",
  sectionWhite: "bg-white",
  sectionGray: "bg-gray-50",
  sectionDark: "bg-gradient-to-br from-slate-900 to-blue-900",
  sectionTitle: "text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6",
  sectionTitleWhite: "text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6",
  sectionSubtitle: "text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
  sectionSubtitleWhite: "text-lg md:text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed",
  // Grid Layouts
  grid3: "grid grid-cols-1 md:grid-cols-3 gap-8",
  grid4: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
  // Safety Feature Cards
  safetyFeatureCard: "group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100",
  safetyFeatureOverlay: "absolute inset-0 bg-gradient-to-br from-blue-500 to-emerald-500 opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500",
  safetyFeatureIconWrapper: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-2xl mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300",
  safetyFeatureTitle: "text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors",
  safetyFeatureDescription: "text-gray-600 leading-relaxed",
  // Workflow Steps
  workflowStep: "text-center group transition-all duration-500",
  workflowIconWrapper: "relative inline-block mb-6",
  workflowIconCircle: "w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300",
  workflowNumberBadge: "absolute -top-2 -right-2 w-8 h-8 bg-orange-500 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-md",
  workflowTitle: "text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors",
  workflowDescription: "text-gray-600 leading-relaxed",
  // Certification Cards
  certificationCard: "bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100 text-center",
  certificationIconWrapper: "inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg mb-4",
  certificationName: "font-bold text-gray-900 mb-2 text-lg",
  certificationDescription: "text-sm text-gray-600 leading-relaxed",
  // CTA Section
  ctaSection: "relative py-20 px-6",
  ctaContainer: "max-w-4xl mx-auto text-center",
  ctaCard: "bg-gradient-to-r from-emerald-500 to-blue-600 rounded-3xl p-12 shadow-2xl",
  ctaTitle: "text-3xl md:text-4xl font-bold text-white mb-6",
  ctaSubtitle: "text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed",
  ctaButtonsContainer: "flex flex-col sm:flex-row gap-4 justify-center"
};

// assets/footerStyles.js
export const footerStyles = {
  // Root wrapper
  footer: "relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden",
  // Animated background
  animatedBg: "absolute inset-0 opacity-5",
  blueCircle: "absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse",
  purpleCircle: "absolute bottom-20 right-20 w-40 h-40 bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000",
  cyanCircle: "absolute top-1/2 left-1/3 w-24 h-24 bg-cyan-500 rounded-full blur-2xl animate-pulse delay-500",
  // Top border
  topBorder: "h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500",
  // Container
  container: "relative z-10 max-w-7xl mx-auto px-6 py-16",
  grid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16",
  // Brand Section
  brandTitle: "flex text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4",
  brandText: "text-slate-300 text-lg leading-relaxed",
  socialWrapper: "flex space-x-4",
  socialItem: "w-12 h-12 rounded-full bg-slate-700/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 transform hover:scale-110 border border-slate-600 hover:border-transparent group",
  socialIcon: "text-lg group-hover:text-white transition-colors",
  // Quick Links
  quickTitle: "text-2xl font-semibold mb-8 flex items-center gap-3",
  quickIconBox: "w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center",
  quickList: "space-y-4",
  quickItem: "group flex items-center text-slate-300 hover:text-white transition-all duration-300 text-lg",
  quickDot: "w-2 h-2 rounded-full bg-blue-500 mr-4 group-hover:bg-cyan-400 transition-colors",
  quickText: "group-hover:translate-x-2 transition-transform duration-300",
  // Newsletter
  newsletterTitle: "text-2xl font-semibold mb-6 flex items-center gap-3",
  newsletterIconBox: "w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center",
  newsletterText: "text-slate-300 mb-6 text-lg leading-relaxed",
  form: "space-y-4",
  input: "w-full px-6 py-4 rounded-xl bg-slate-700/50 backdrop-blur-sm border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300",
  button: "w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg",
  privacyText: "text-slate-400 text-sm mt-4",
  // Attribution Section
  attributionWrapper: "mt-16 pt-8 border-t border-slate-700/50",
  attributionContainer: "flex flex-col sm:flex-row items-center justify-between gap-6",
  logoWrapper: "flex items-center gap-4",
  logoGlow: "absolute inset-0 bg-red-500 rounded-full blur-lg opacity-30",
  logoIcon: "relative text-5xl text-red-500 animate-pulse",
  creditText: "text-slate-300 text-lg",
  creditLink: "text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text font-semibold hover:from-blue-300 hover:to-purple-300 transition-all duration-300",
  copyRight: "text-slate-400 text-sm",
};
