import React, { useState } from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLink, FaTruck } from 'react-icons/fa';
import { GiSpiderMask } from 'react-icons/gi';
import { FiMail, FiCheck } from 'react-icons/fi';
import { BiMailSend } from 'react-icons/bi';
import { footerStyles } from '../assets/dummyStyles';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);

    const socialLinks = [
        { icon: FaFacebookF, url: 'https://www.facebook.com/', color: 'hover:bg-blue-600' },
        { icon: FaTwitter, url: 'https://twitter.com/', color: 'hover:bg-sky-500' },
        { icon: FaInstagram, url: 'https://www.instagram.com/', color: 'hover:bg-pink-600' },
        { icon: FaYoutube, url: 'https://www.youtube.com/', color: 'hover:bg-red-600' },
    ];

    const quickLinks = [
        { label: 'Home', path: '' },
        { label: 'Book a Driver', path: 'bookadriver' },
        { label: 'Track your Driver', path: 'trackyourdriver' },
    ];

    const environmentalLinks = [
        { label: 'Safety', path: 'safety' },
        { label: 'Sustainability', path: 'sustainability' },
    ];

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setEmail('');
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    return (
        <footer className={footerStyles.footer}>
            {/* Animated Background */}
            <div className={footerStyles.animatedBg}>
                <div className={footerStyles.blueCircle}></div>
                <div className={footerStyles.purpleCircle}></div>
                <div className={footerStyles.cyanCircle}></div>
            </div>

            {/* Top Gradient Border */}
            <div className={footerStyles.topBorder}></div>

            <div className={footerStyles.container}>
                <div className={footerStyles.grid}>
                {/* Brand Section */}
                    <div>
                        <div className="mb-6">
                            <h2 className={footerStyles.brandTitle}>
                                <FaTruck className="text-orange-700 text-4xl" /> 
                                Logi<span className="text-white">App</span>
                            </h2>
                            <p className={footerStyles.brandText}>
                                Stay in control with LogiApp — your all-in-one tool for real-time tracking,
                                route optimization, and smart logistics.
                            </p>
                        </div>

                        <div className={footerStyles.socialWrapper}>
                            {socialLinks.map((social, idx) => (
                                <a key={idx} href={social.url} target="_blank" rel="noreferrer"
                                    aria-label={`Visit our ${social.icon.name.replace('Fa', '')} page`}
                                    className={`${footerStyles.socialItem} ${social.color}`}>
                                    <social.icon className={footerStyles.socialIcon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className={footerStyles.quickTitle}>
                            <div className={footerStyles.quickIconBox}>
                                <FaLink className="text-white text-sm" />
                            </div>
                            Navigation
                        </h3>
                        <ul className={footerStyles.quickList}>
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href={`/${link.path}`} className={footerStyles.quickItem} >
                                        <span className={footerStyles.quickDot}></span>
                                        <span className={footerStyles.quickText}>{link.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Environmental Links */}
                    <div>
                        <h3 className={footerStyles.quickTitle}>
                            <div className={footerStyles.quickIconBox}>
                                <FaLink className="text-white text-sm" />
                            </div>
                            Environments
                        </h3>
                        <ul className={footerStyles.quickList}>
                            {environmentalLinks.map((link, idx) => (
                                <li key={idx}>
                                    <a href={`/${link.path}`} className={footerStyles.quickItem} >
                                        <span className={footerStyles.quickDot}></span>
                                        <span className={footerStyles.quickText}>{link.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className={footerStyles.newsletterTitle}>
                            <div className={footerStyles.newsletterIconBox}>
                                <FiMail className="text-white text-sm" />
                            </div>
                            Newsletter
                        </h3>
                        <p className={footerStyles.newsletterText}>
                            Get the latest in delivery tech, route optimization tips, and LogiApp updates — all in one place.
                        </p>

                        <form onSubmit={handleSubscribe} className={footerStyles.form}>
                            <div className="relative">
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter Email Address" className={footerStyles.input} />
                            </div>

                            <button type="submit" disabled={isSubscribed} className={footerStyles.button} >
                                {isSubscribed ? (
                                    <>
                                        <FiCheck className="text-xl" />
                                        <span>Subscribed!</span>
                                    </>
                                ) : (
                                    <>
                                        <BiMailSend className="text-xl" />
                                        <span>Subscribe</span>
                                    </>
                                )}
                            </button>
                        </form>

                        <p className={footerStyles.privacyText}>
                            We respect your privacy. Unsubscribe at any time.
                        </p>
                    </div>
                </div>

                {/* Attribution */}
                <div className={footerStyles.attributionWrapper}>
                    <div className={footerStyles.attributionContainer}>
                        <div className={footerStyles.logoWrapper}>
                            <div className="relative">
                                <div className={footerStyles.logoGlow}></div>
                                <GiSpiderMask className={footerStyles.logoIcon} />
                            </div>
                            <div>
                                <p className={footerStyles.creditText}>
                                    Designed with ❤️ by{' '}
                                    <a href="https://github.com/SohanMax149" target="_blank" rel="noreferrer"
                                        className={footerStyles.creditLink} >
                                        Sohan Shetty
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className={footerStyles.copyRight}>
                            © 2025 LogiApp. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
