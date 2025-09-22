import React, { useState, useEffect } from "react";
import { FaArrowRight, FaStar } from "react-icons/fa";
import { driverFeatures, sampleDrivers, workflowSteps, vehicleTypes, statsData } from "../assets/dummyData";
import { landingPageDummyStyles as styles } from "../assets/dummyStyles";

// Animated Counter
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

// Driver Feature Card
function DriverFeatureCard({ icon: Icon, title, description, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { const timer = setTimeout(() => setIsVisible(true), delay); return () => clearTimeout(timer); }, [delay]);

    return (
        <div className={`${styles.driverFeatureCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={styles.driverFeatureOverlay}></div>
            <div className="relative z-10">
                <div className={styles.driverFeatureIconWrapper}><Icon className="text-white text-2xl" /></div>
                <h3 className={styles.driverFeatureTitle}>{title}</h3>
                <p className={styles.driverFeatureDescription}>{description}</p>
            </div>
        </div>
    );
}

// Driver Profile Card
function DriverProfileCard({ name, rating, deliveries, vehicle, icon: Icon, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { const timer = setTimeout(() => setIsVisible(true), delay); return () => clearTimeout(timer); }, [delay]);

    return (
        <div className={`${styles.driverCard} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="text-center">
                <div className={styles.driverIconWrapper}><Icon className="text-white text-2xl" /></div>
                <h3 className={styles.driverName}>{name}</h3>
                <div className={styles.driverRatingWrapper}>
                    {[...Array(5)].map((_, i) => <FaStar key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} />)}
                    <span className="ml-2 text-sm text-gray-600">{rating}.0</span>
                </div>
                <div className={styles.driverDetails}>
                    <div className="flex items-center justify-center">{deliveries}+ Deliveries</div>
                    <div className="flex items-center justify-center">{vehicle}</div>
                </div>
            </div>
        </div>
    );
}

// Workflow Step
function WorkflowStep({ number, title, description, icon: Icon, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => { const timer = setTimeout(() => setIsVisible(true), delay); return () => clearTimeout(timer); }, [delay]);

    return (
        <div className={`${styles.workflowStep} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className={styles.workflowIconWrapper}>
                <div className={styles.workflowIconCircle}><Icon className="text-white text-2xl" /></div>
                <div className={styles.workflowNumberBadge}>{number}</div>
            </div>
            <h3 className={styles.workflowTitle}>{title}</h3>
            <p className={styles.workflowDescription}>{description}</p>
        </div>
    );
}

// Stats Section
function StatsSection() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {statsData.map((stat, index) => (
                <div key={index} className="group">
                    <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2 group-hover:scale-110 transition-transform duration-300">
                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-white text-xl">{stat.label}</p>
                </div>
            ))}
        </div>
    );
}

// Landing Page
export default function LandingPage() {
    return (
        <div className="bg-gray-50 overflow-hidden">

            {/* Hero Section */}
            <section className={styles.heroSection}>
                <div className={styles.heroOverlay}></div>
                <div className={styles.heroContainer}>
                    <h1 className={styles.heroTitle}>
                        Professional Drivers for 
                        <span className={styles.heroGradientText}>Every Delivery</span>
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Connect with verified, professional drivers in your area. From documents to furniture, 
                        our trusted driver network ensures your goods reach safely from pickup to dropoff.
                    </p>
                    <div className={styles.heroButtonsContainer}>
                        <a href="/bookadriver">
                            <button className={styles.heroButtonPrimary}>
                                Book a Driver Now <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200"/>
                            </button>
                        </a>
                        <button className={styles.heroButtonSecondary}>
                            Join as Driver <FaArrowRight className="ml-2"/>
                        </button>
                    </div>
                    <div className={styles.statsWrapper}>
                        <StatsSection />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className={`${styles.sectionWrapper} ${styles.sectionWhite}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={styles.sectionTitle}>
                            How LogiApp Works
                        </h2>
                        <p className={styles.sectionSubtitle}>
                            Simple 4-step process to get your items delivered by trusted drivers
                        </p>
                    </div>
                    <div className={styles.grid4}>
                        {workflowSteps.map((step, index) => (
                            <WorkflowStep key={index} {...step} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Driver Features */}
            <section className={`${styles.sectionWrapper} ${styles.sectionGray}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={styles.sectionTitle}>Why Choose Our Drivers?</h2>
                        <p className={styles.sectionSubtitle}>Professional, verified, and experienced drivers you can trust with your deliveries</p>
                    </div>
                    <div className={styles.grid3}>
                        {driverFeatures.map((feature, index) => (
                            <DriverFeatureCard key={index} {...feature} delay={index * 100} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet Drivers */}
            <section className={`${styles.sectionWrapper} ${styles.sectionWhite}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={styles.sectionTitle}>
                            Meet Our Top Drivers
                        </h2>
                        <p className={styles.sectionSubtitle}>
                            Experienced professionals ready to handle your deliveries
                        </p>
                    </div>
                    <div className={styles.grid4}>
                        {sampleDrivers.map((driver, index) => (
                            <DriverProfileCard key={index} {...driver} delay={index * 150} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Vehicle Types */}
            <section className={`${styles.sectionWrapper} ${styles.sectionGray}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className={styles.sectionTitle}>
                            Choose Your Vehicle Type
                        </h2>
                        <p className={styles.sectionSubtitle}>
                            Different vehicles for different delivery needs
                        </p>
                    </div>
                    <div className={styles.grid4}>
                        {vehicleTypes.map((vehicle, index) => (
                            <div key={index} className={styles.vehicleCard}>
                                <div className={styles.vehicleIconWrapper}><vehicle.icon className="text-white text-2xl"/></div>
                                <h3 className={styles.vehicleName}>{vehicle.name}</h3>
                                <p className={styles.vehicleCapacity}>{vehicle.capacity}</p>
                                <p className={styles.vehicleBest}>Best for: {vehicle.best}</p>
                                <p className={styles.vehiclePrice}>{vehicle.price}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
