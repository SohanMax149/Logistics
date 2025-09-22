import React, { useState, useEffect } from "react";
import { FaShieldAlt, FaEye, FaPhone, FaCheckCircle, FaTruck, FaMapMarkerAlt, FaClock, FaUsers, FaAward, FaLock, FaStar, FaArrowRight } from "react-icons/fa";
import { safetyPageStyles } from '../assets/dummyStyles'

// Dummy data for Safety page
const safetyFeatures = [
{
    icon: FaShieldAlt,
    title: "Driver Verification",
    description: "Multi-level background checks including criminal history, driving records, and professional references for maximum security."
},
{
    icon: FaEye,
    title: "24/7 Real-Time Tracking",
    description: "Advanced GPS monitoring with route optimization and live location sharing for complete transparency."
},
{
    icon: FaPhone,
    title: "Emergency Response",
    description: "Instant emergency support with dedicated response teams available 24/7 for immediate assistance."
}
];

const safetyStats = [
    { value: 99.9, suffix: "%", label: "Delivery Success Rate" },
    { value: 50, suffix: "K+", label: "Verified Drivers" },
    { value: 2.5, suffix: "M+", label: "Safe Deliveries" },
    { value: 2, suffix: " min", label: "Response Time" }
];

const certifications = [
{
    icon: FaAward,
    name: "ISO 27001",
    description: "Information Security Management System certification ensuring data protection."
},
{
    icon: FaTruck,
    name: "DOT Certified",
    description: "Department of Transportation compliance for commercial vehicle operations."
},
{
    icon: FaShieldAlt,
    name: "FMCSA Compliant",
    description: "Federal Motor Carrier Safety Administration regulatory compliance."
},
{
    icon: FaLock,
    name: "SOC 2 Type II",
    description: "Security, availability, and confidentiality controls verification."
}
];

const safetyWorkflow = [
{
    number: 1,
    icon: FaUsers,
    title: "Driver Screening",
    description: "Comprehensive background checks, identity verification, and driving record analysis before onboarding."
},
{
    number: 2,
    icon: FaEye,
    title: "Real-Time Monitoring",
    description: "Continuous GPS tracking, speed monitoring, and route optimization throughout the delivery process."
},
{
    number: 3,
    icon: FaPhone,
    title: "24/7 Support",
    description: "Round-the-clock emergency response team ready to assist with any safety concerns or incidents."
},
{
    number: 4,
    icon: FaCheckCircle,
    title: "Delivery Confirmation",
    description: "Secure delivery confirmation with photo proof and digital signature for complete accountability."
}
];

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

// Safety Feature Card Component
function SafetyFeatureCard({ icon: Icon, title, description, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { 
        const timer = setTimeout(() => setIsVisible(true), delay); 
        return () => clearTimeout(timer); 
    }, [delay]);

    return (
        <div className={`${safetyPageStyles.safetyFeatureCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={safetyPageStyles.safetyFeatureOverlay}></div>
            <div className="relative z-10">
                <div className={safetyPageStyles.safetyFeatureIconWrapper}>
                    <Icon className="text-white text-2xl" />
                </div>
                <h3 className={safetyPageStyles.safetyFeatureTitle}>{title}</h3>
                <p className={safetyPageStyles.safetyFeatureDescription}>{description}</p>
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
        <div className={`${safetyPageStyles.workflowStep} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={safetyPageStyles.workflowIconWrapper}>
                <div className={safetyPageStyles.workflowIconCircle}>
                    <Icon className="text-white text-2xl" />
                </div>
                <div className={safetyPageStyles.workflowNumberBadge}>{number}</div>
            </div>
            <h3 className={safetyPageStyles.workflowTitle}>{title}</h3>
            <p className={safetyPageStyles.workflowDescription}>{description}</p>
        </div>
    );
}

// Certification Card Component
function CertificationCard({ icon: Icon, name, description, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { 
        const timer = setTimeout(() => setIsVisible(true), delay); 
        return () => clearTimeout(timer); 
    }, [delay]);

    return (
        <div className={`${safetyPageStyles.certificationCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={safetyPageStyles.certificationIconWrapper}>
                <Icon className="text-white text-lg" />
            </div>
            <h4 className={safetyPageStyles.certificationName}>{name}</h4>
            <p className={safetyPageStyles.certificationDescription}>{description}</p>
        </div>
    );
}

// Stats Section Component
function StatsSection() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {safetyStats.map((stat, index) => (
                <div key={index} className="group">
                    <div className="text-3xl md:text-4xl font-bold text-emerald-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-white text-lg font-medium">{stat.label}</p>
                </div>
            ))}
        </div>
    );
}

// Main Safety Page Component
export default function Safety() {
    return (
        <div className="bg-gray-50 overflow-hidden">
            
            {/* Hero Section */}
            <section className={safetyPageStyles.heroSection}>
                <div className={safetyPageStyles.heroOverlay}></div>
                <div className={safetyPageStyles.heroContainer}>
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full mb-8 mx-auto shadow-2xl">
                        <FaShieldAlt className="text-white text-3xl" />
                    </div>
                    <h1 className={safetyPageStyles.heroTitle}>
                        Safety First at
                        <span className={safetyPageStyles.heroGradientText}> LogiApp</span>
                    </h1>
                    <p className={safetyPageStyles.heroSubtitle}>
                        Your trust drives our innovation. Experience logistics with military-grade security, 
                        real-time transparency, and unwavering commitment to safety for every delivery.
                    </p>
                    <div className={safetyPageStyles.heroButtonsContainer}>
                        <button className={safetyPageStyles.heroButtonPrimary}>
                            View Safety Report <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200"/>
                        </button>
                        <button className={safetyPageStyles.heroButtonSecondary}>
                            Contact Safety Team <FaPhone className="ml-2"/>
                        </button>
                    </div>
                    <div className={safetyPageStyles.statsWrapper}>
                        <StatsSection />
                    </div>
                </div>
            </section>

            {/* Safety Process */}
            <section className={`${safetyPageStyles.sectionWrapper} ${safetyPageStyles.sectionWhite}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={safetyPageStyles.sectionTitle}>
                            Our Safety Process
                        </h2>
                        <p className={safetyPageStyles.sectionSubtitle}>
                            Four-layer security approach ensuring maximum protection for your deliveries
                        </p>
                    </div>
                    <div className={safetyPageStyles.grid4}>
                        {safetyWorkflow.map((step, index) => (
                            <WorkflowStep key={index} {...step} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Safety Features */}
            <section className={`${safetyPageStyles.sectionWrapper} ${safetyPageStyles.sectionGray}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={safetyPageStyles.sectionTitle}>Multi-Layered Security</h2>
                        <p className={safetyPageStyles.sectionSubtitle}>
                            Advanced safety measures protecting every aspect of your logistics experience
                        </p>
                    </div>
                    <div className={safetyPageStyles.grid3}>
                        {safetyFeatures.map((feature, index) => (
                            <SafetyFeatureCard key={index} {...feature} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Certifications */}
            <section className={`${safetyPageStyles.sectionWrapper} ${safetyPageStyles.sectionWhite}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={safetyPageStyles.sectionTitle}>
                            Industry Certifications
                        </h2>
                        <p className={safetyPageStyles.sectionSubtitle}>
                            Compliance with the highest industry standards and regulations
                        </p>
                    </div>
                    <div className={safetyPageStyles.grid4}>
                        {certifications.map((cert, index) => (
                            <CertificationCard key={index} {...cert} delay={index * 150} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className={`${safetyPageStyles.sectionWrapper} ${safetyPageStyles.sectionGray}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={safetyPageStyles.sectionTitle}>
                            Trusted by Thousands
                        </h2>
                        <p className={safetyPageStyles.sectionSubtitle}>
                            Join businesses who rely on LogiApp for secure logistics
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                            <FaAward className="text-4xl text-yellow-500 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">Award Winning</h4>
                            <p className="text-gray-600">Recognized for excellence in logistics safety</p>
                        </div>
                        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                            <FaUsers className="text-4xl text-blue-500 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">10,000+ Businesses</h4>
                            <p className="text-gray-600">Companies trust our secure delivery network</p>
                        </div>
                        <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
                            <FaStar className="text-4xl text-emerald-500 mx-auto mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 mb-2">4.9/5 Rating</h4>
                            <p className="text-gray-600">Customer satisfaction in safety measures</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={safetyPageStyles.ctaSection}>
                <div className={safetyPageStyles.ctaContainer}>
                    <div className={safetyPageStyles.ctaCard}>
                        <FaMapMarkerAlt className="text-4xl text-white mx-auto mb-6" />
                        <h2 className={safetyPageStyles.ctaTitle}>
                            Experience Safe Logistics Today
                        </h2>
                        <p className={safetyPageStyles.ctaSubtitle}>
                            Join thousands of businesses who trust LogiApp for secure, reliable, 
                            and transparent logistics solutions with military-grade protection.
                        </p>
                        <div className={safetyPageStyles.ctaButtonsContainer}>
                            <a href="/bookadriver">
                                <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-xl hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg">
                                    Start Safe Shipping
                                </button>
                            </a>
                            <button className="border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-blue-600 transition-all duration-300">
                                Download Safety Guide
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}