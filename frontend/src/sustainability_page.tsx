import React, { useState, useEffect } from "react";
import { FaLeaf, FaRoute, FaCar, FaFileAlt, FaRecycle, FaSolarPanel, FaWater, FaTree, FaAward, FaGlobe, FaChartLine, FaArrowRight, FaChevronDown } from "react-icons/fa";
import { FiMapPin, FiCalendar, FiClock, FiArrowRight as FiArrowRightIcon } from "react-icons/fi";

// Dummy data for Sustainability page
const sustainabilityFeatures = [
    {
        icon: FaRoute,
        title: "AI Route Optimization",
        description: "Smart algorithms reduce travel distance by 30% and cut fuel consumption through intelligent route planning and load optimization."
    },
    {
        icon: FaCar,
        title: "Green Fleet Initiative",
        description: "Promoting electric and hybrid vehicles with incentives for eco-friendly transportation and carbon-neutral delivery options."
    },
    {
        icon: FaFileAlt,
        title: "Paperless Operations",
        description: "100% digital documentation system eliminates paper waste while improving efficiency and reducing environmental footprint."
    }
];

const sustainabilityStats = [
    { value: 40, suffix: "%", label: "Carbon Reduction" },
    { value: 25, suffix: "K", label: "Trees Saved" },
    { value: 1.2, suffix: "M", label: "Miles Optimized" },
    { value: 85, suffix: "%", label: "Digital Operations" }
];

const greenInitiatives = [
    {
        icon: FaSolarPanel,
        name: "Solar Powered",
        description: "Warehouses powered by renewable solar energy reducing grid dependency."
    },
    {
        icon: FaWater,
        name: "Water Conservation",
        description: "Rainwater harvesting and water recycling systems in all facilities."
    },
    {
        icon: FaRecycle,
        name: "Waste Reduction",
        description: "Zero-waste-to-landfill policy with comprehensive recycling programs."
    },
    {
        icon: FaTree,
        name: "Carbon Offsetting",
        description: "Tree plantation drives to offset carbon footprint from operations."
    }
];

const sustainabilityWorkflow = [
    {
        number: 1,
        icon: FaChartLine,
        title: "Carbon Assessment",
        description: "Comprehensive analysis of carbon footprint across all logistics operations and delivery routes."
    },
    {
        number: 2,
        icon: FaRoute,
        title: "Route Optimization",
        description: "AI-powered route planning reduces fuel consumption and minimizes environmental impact."
    },
    {
        number: 3,
        icon: FaCar,
        title: "Green Vehicle Selection",
        description: "Prioritizing electric, hybrid, and fuel-efficient vehicles for sustainable transportation."
    },
    {
        number: 4,
        icon: FaLeaf,
        title: "Impact Monitoring",
        description: "Real-time tracking of environmental impact with detailed sustainability reporting."
    }
];

// Updated styles matching BookingForm UI patterns
const sustainabilityPageStyles = {
    // Container and Layout
    container: "min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 overflow-hidden",
    section: "py-16 px-4 sm:px-6 lg:px-8",
    maxWidth: "max-w-7xl mx-auto",
    
    // Hero Section
    heroContainer: "relative text-center py-20",
    heroTitle: "text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight",
    heroGradientText: "bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent",
    heroSubtitle: "text-xl md:text-2xl text-indigo-200 max-w-4xl mx-auto leading-relaxed mb-12",
    heroIconWrapper: "inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mb-8 mx-auto shadow-2xl",
    
    // Stats Section
    statsWrapper: "bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 mb-16",
    statsGrid: "grid grid-cols-2 md:grid-cols-4 gap-8 text-center",
    statNumber: "text-3xl md:text-4xl font-bold text-emerald-400 mb-2 group-hover:scale-110 transition-transform duration-300",
    statLabel: "text-white text-lg font-medium",
    
    // Buttons
    buttonContainer: "flex flex-col sm:flex-row gap-6 justify-center mb-16",
    primaryButton: "group bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 px-8 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 shadow-lg flex items-center justify-center",
    secondaryButton: "group border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-green-600 transition-all duration-300 flex items-center justify-center",
    
    // Feature Cards
    cardGrid: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-16",
    featureCard: "group relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105",
    featureCardOverlay: "absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500",
    featureIconWrapper: "inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300",
    featureTitle: "text-2xl font-bold text-white mb-4 group-hover:text-green-300 transition-colors",
    featureDescription: "text-indigo-200 leading-relaxed",
    
    // Workflow Steps
    workflowGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16",
    workflowStep: "text-center group transition-all duration-500",
    workflowIconWrapper: "relative inline-block mb-6",
    workflowIconCircle: "w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300",
    workflowNumberBadge: "absolute -top-2 -right-2 w-8 h-8 bg-orange-500 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-md",
    workflowTitle: "text-xl font-bold text-white mb-4 group-hover:text-green-300 transition-colors",
    workflowDescription: "text-indigo-200 leading-relaxed",
    
    // Initiative Cards
    initiativeGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16",
    initiativeCard: "bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 text-center",
    initiativeIconWrapper: "inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-lg mb-4",
    initiativeName: "font-bold text-white mb-2 text-lg",
    initiativeDescription: "text-sm text-indigo-200 leading-relaxed",
    
    // Section Headers
    sectionHeader: "text-center mb-16",
    sectionTitle: "text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6",
    sectionSubtitle: "text-lg md:text-xl text-indigo-200 max-w-3xl mx-auto leading-relaxed",
    
    // Impact Metrics
    impactGrid: "grid grid-cols-1 md:grid-cols-3 gap-8 mb-16",
    impactCard: "text-center bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300",
    impactIcon: "text-4xl mx-auto mb-4",
    impactTitle: "text-xl font-bold text-white mb-2",
    impactText: "text-indigo-200",
    
    // CTA Section
    ctaContainer: "max-w-4xl mx-auto text-center",
    ctaCard: "bg-gradient-to-r from-green-500/20 to-emerald-600/20 backdrop-blur-sm rounded-3xl p-12 border border-white/20",
    ctaTitle: "text-3xl md:text-4xl font-bold text-white mb-6",
    ctaSubtitle: "text-xl text-indigo-200 mb-8 max-w-2xl mx-auto leading-relaxed",
    ctaButtonsContainer: "flex flex-col sm:flex-row gap-4 justify-center"
};

// Animated Counter Component
function AnimatedCounter({ end, duration = 2000, suffix = "" }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [end, duration]);

    return <span>{count.toLocaleString()}{suffix}</span>;
}

// Sustainability Feature Card Component
function SustainabilityFeatureCard({ icon: Icon, title, description, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { 
        const timer = setTimeout(() => setIsVisible(true), delay); 
        return () => clearTimeout(timer); 
    }, [delay]);

    return (
        <div className={`${sustainabilityPageStyles.featureCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={sustainabilityPageStyles.featureCardOverlay}></div>
            <div className="relative z-10">
                <div className={sustainabilityPageStyles.featureIconWrapper}>
                    <Icon className="text-white text-2xl" />
                </div>
                <h3 className={sustainabilityPageStyles.featureTitle}>{title}</h3>
                <p className={sustainabilityPageStyles.featureDescription}>{description}</p>
            </div>
        </div>
    );
}

// Workflow Step Component
function WorkflowStep({ number, title, description, icon: Icon, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { 
        const timer = setTimeout(() => setIsVisible(true), delay); 
        return () => clearTimeout(timer); 
    }, [delay]);

    return (
        <div className={`${sustainabilityPageStyles.workflowStep} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={sustainabilityPageStyles.workflowIconWrapper}>
                <div className={sustainabilityPageStyles.workflowIconCircle}>
                    <Icon className="text-white text-2xl" />
                </div>
                <div className={sustainabilityPageStyles.workflowNumberBadge}>{number}</div>
            </div>
            <h3 className={sustainabilityPageStyles.workflowTitle}>{title}</h3>
            <p className={sustainabilityPageStyles.workflowDescription}>{description}</p>
        </div>
    );
}

// Initiative Card Component
function InitiativeCard({ icon: Icon, name, description, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { 
        const timer = setTimeout(() => setIsVisible(true), delay); 
        return () => clearTimeout(timer); 
    }, [delay]);

    return (
        <div className={`${sustainabilityPageStyles.initiativeCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={sustainabilityPageStyles.initiativeIconWrapper}>
                <Icon className="text-white text-lg" />
            </div>
            <h4 className={sustainabilityPageStyles.initiativeName}>{name}</h4>
            <p className={sustainabilityPageStyles.initiativeDescription}>{description}</p>
        </div>
    );
}

// Stats Section Component
function StatsSection() {
    return (
        <div className={sustainabilityPageStyles.statsGrid}>
            {sustainabilityStats.map((stat, index) => (
                <div key={index} className="group">
                    <div className={sustainabilityPageStyles.statNumber}>
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className={sustainabilityPageStyles.statLabel}>{stat.label}</p>
                </div>
            ))}
        </div>
    );
}

// Main Sustainability Page Component
export default function Sustainability() {
    return (
        <div className={sustainabilityPageStyles.container}>
            
            {/* Hero Section */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.maxWidth}>
                    <div className={sustainabilityPageStyles.heroContainer}>
                        <div className={sustainabilityPageStyles.heroIconWrapper}>
                            <FaLeaf className="text-white text-3xl" />
                        </div>
                        <h1 className={sustainabilityPageStyles.heroTitle}>
                            Building a
                            <span className={sustainabilityPageStyles.heroGradientText}> Greener Future</span>
                        </h1>
                        <p className={sustainabilityPageStyles.heroSubtitle}>
                            Leading the logistics industry towards environmental sustainability through 
                            innovative technology, green practices, and carbon-neutral operations.
                        </p>
                        
                        <div className={sustainabilityPageStyles.buttonContainer}>
                            <button className={sustainabilityPageStyles.primaryButton}>
                                View Impact Report 
                                <FiArrowRightIcon className="ml-2 group-hover:translate-x-1 transition-transform duration-200"/>
                            </button>
                            <button className={sustainabilityPageStyles.secondaryButton}>
                                Join Green Initiative 
                                <FaLeaf className="ml-2"/>
                            </button>
                        </div>
                        
                        <div className={sustainabilityPageStyles.statsWrapper}>
                            <StatsSection />
                        </div>
                    </div>
                </div>
            </section>

            {/* Sustainability Process */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.maxWidth}>
                    <div className={sustainabilityPageStyles.sectionHeader}>
                        <h2 className={sustainabilityPageStyles.sectionTitle}>
                            Our Green Approach
                        </h2>
                        <p className={sustainabilityPageStyles.sectionSubtitle}>
                            Four-step sustainability framework reducing environmental impact across all operations
                        </p>
                    </div>
                    <div className={sustainabilityPageStyles.workflowGrid}>
                        {sustainabilityWorkflow.map((step, index) => (
                            <WorkflowStep key={index} {...step} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Sustainability Features */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.maxWidth}>
                    <div className={sustainabilityPageStyles.sectionHeader}>
                        <h2 className={sustainabilityPageStyles.sectionTitle}>Eco-Friendly Solutions</h2>
                        <p className={sustainabilityPageStyles.sectionSubtitle}>
                            Revolutionary green technologies transforming the logistics landscape
                        </p>
                    </div>
                    <div className={sustainabilityPageStyles.cardGrid}>
                        {sustainabilityFeatures.map((feature, index) => (
                            <SustainabilityFeatureCard key={index} {...feature} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Green Initiatives */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.maxWidth}>
                    <div className={sustainabilityPageStyles.sectionHeader}>
                        <h2 className={sustainabilityPageStyles.sectionTitle}>
                            Green Initiatives
                        </h2>
                        <p className={sustainabilityPageStyles.sectionSubtitle}>
                            Comprehensive environmental programs driving positive change
                        </p>
                    </div>
                    <div className={sustainabilityPageStyles.initiativeGrid}>
                        {greenInitiatives.map((initiative, index) => (
                            <InitiativeCard key={index} {...initiative} delay={index * 150} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Metrics */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.maxWidth}>
                    <div className={sustainabilityPageStyles.sectionHeader}>
                        <h2 className={sustainabilityPageStyles.sectionTitle}>
                            Environmental Impact
                        </h2>
                        <p className={sustainabilityPageStyles.sectionSubtitle}>
                            Measurable results from our commitment to sustainability
                        </p>
                    </div>
                    <div className={sustainabilityPageStyles.impactGrid}>
                        <div className={sustainabilityPageStyles.impactCard}>
                            <FaGlobe className={`${sustainabilityPageStyles.impactIcon} text-green-400`} />
                            <h4 className={sustainabilityPageStyles.impactTitle}>Carbon Neutral</h4>
                            <p className={sustainabilityPageStyles.impactText}>Achieved carbon neutrality across all operations</p>
                        </div>
                        <div className={sustainabilityPageStyles.impactCard}>
                            <FaTree className={`${sustainabilityPageStyles.impactIcon} text-emerald-400`} />
                            <h4 className={sustainabilityPageStyles.impactTitle}>Forest Restoration</h4>
                            <p className={sustainabilityPageStyles.impactText}>Planted over 25,000 trees for carbon offsetting</p>
                        </div>
                        <div className={sustainabilityPageStyles.impactCard}>
                            <FaAward className={`${sustainabilityPageStyles.impactIcon} text-yellow-400`} />
                            <h4 className={sustainabilityPageStyles.impactTitle}>Green Certified</h4>
                            <p className={sustainabilityPageStyles.impactText}>Recognized for environmental excellence</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={sustainabilityPageStyles.section}>
                <div className={sustainabilityPageStyles.ctaContainer}>
                    <div className={sustainabilityPageStyles.ctaCard}>
                        <FaGlobe className="text-4xl text-green-400 mx-auto mb-6" />
                        <h2 className={sustainabilityPageStyles.ctaTitle}>
                            Join Our Green Mission
                        </h2>
                        <p className={sustainabilityPageStyles.ctaSubtitle}>
                            Partner with LogiApp to reduce your carbon footprint while maintaining 
                            efficient logistics operations. Together, we can build a sustainable future.
                        </p>
                        <div className={sustainabilityPageStyles.ctaButtonsContainer}>
                            <a href="/bookadriver">
                                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold py-4 px-8 rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-105">
                                    Start Green Shipping
                                </button>
                            </a>
                            <button className="border-2 border-white/50 text-white font-bold py-4 px-8 rounded-xl hover:bg-white/10 transition-all duration-300">
                                Download Sustainability Report
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}