/**
 * QUICK START: Copy-paste this file as web/src/app/[slug]/page.js
 * 
 * This handles all four policy routes:
 * - /contact-us
 * - /shipping-policy
 * - /refund-policy
 * - /privacy-agreement
 */

"use client";

import { Mail, Phone, MapPin, Send, ArrowLeft, Flame } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Page() {
  const pathname = usePathname();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const pageType = pathname.split('/').filter(Boolean)[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const getTitles = () => ({
    'contact-us': 'Contact The Horde',
    'shipping-policy': 'Shipping Policy',
    'refund-policy': 'Refund Policy',
    'privacy-agreement': 'Privacy Agreement'
  })[pageType] || 'Policy';

  const renderContent = () => {
    switch(pageType) {
      case 'contact-us':
        return (
          <div style={{marginTop: '2rem'}}>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem'}}>
              <div>
                <div style={{padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', background: 'rgba(255,42,0,0.05)'}}>
                  <div style={{marginBottom: '1rem'}}><Mail size={24} color="#ff2a00" /></div>
                  <h3 style={{marginBottom: '0.5rem'}}>Email Us</h3>
                  <p>Send us your questions and we'll respond within 24 hours.</p>
                  <a href="mailto:support@dragonenergy.com" style={{color: '#ff2a00', textDecoration: 'none', fontWeight: 'bold'}}>support@dragonenergy.com</a>
                </div>
                <div style={{padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', background: 'rgba(255,42,0,0.05)', marginTop: '1rem'}}>
                  <div style={{marginBottom: '1rem'}}><Phone size={24} color="#ff2a00" /></div>
                  <h3 style={{marginBottom: '0.5rem'}}>Call Us</h3>
                  <p>Speak directly with our customer support team.</p>
                  <a href="tel:+1-800-DRAGON-1" style={{color: '#ff2a00', textDecoration: 'none', fontWeight: 'bold'}}>+1-800-DRAGON-1</a>
                </div>
                <div style={{padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', background: 'rgba(255,42,0,0.05)', marginTop: '1rem'}}>
                  <div style={{marginBottom: '1rem'}}><MapPin size={24} color="#ff2a00" /></div>
                  <h3 style={{marginBottom: '0.5rem'}}>Visit Us</h3>
                  <p>Stop by our headquarters and experience the beast firsthand.</p>
                  <address style={{fontStyle: 'normal', color: '#ff2a00', fontWeight: 'bold'}}>123 Energy Ave, Power City, PC 12345</address>
                </div>
              </div>

              <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px'}}>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', boxSizing: 'border-box'}} />
                </div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', boxSizing: 'border-box'}} />
                </div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="What is this about?" required style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', boxSizing: 'border-box'}} />
                </div>
                <div>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Message</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us more..." rows="5" required style={{width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', boxSizing: 'border-box', fontFamily: 'inherit'}} />
                </div>
                <button type="submit" style={{padding: '1rem', background: '#ff2a00', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'}}><Send size={18} /> Send Message</button>
                {submitted && <div style={{color: '#4ade80', fontWeight: 'bold'}}>✓ Message sent! We'll get back to you soon.</div>}
              </form>
            </div>
          </div>
        );

      case 'shipping-policy':
        return (
          <div style={{marginTop: '2rem', lineHeight: '1.8'}}>
            <div>
              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Delivery Information</h3>
              <p>Dragon Energy drinks are dispatched with priority courier services to ensure swift delivery. We ship to most locations within the continental United States.</p>
              
              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Shipping Timeframe</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li><strong>Standard Shipping (5-7 business days):</strong> $5.99 USD per order</li>
                <li><strong>Express Shipping (2-3 business days):</strong> $12.99 USD per order</li>
                <li><strong>Overnight Shipping (Next business day):</strong> $19.99 USD per order</li>
                <li><strong>Free Shipping:</strong> Orders over $100 USD</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Order Processing</h3>
              <p>All orders are processed within 24 hours of receipt. Orders placed on weekends or holidays will be processed on the next business day.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Shipping Address</h3>
              <p>Please ensure your shipping address is correct at checkout. We are not responsible for packages delivered to incorrect addresses provided by the customer.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Tracking Your Order</h3>
              <p>Once your order ships, you'll receive an email with a tracking number. Use this number to track your package through our carrier's tracking system.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>International Shipping</h3>
              <p>We currently ship to select countries. International orders may incur additional customs and import duties, which are the responsibility of the recipient.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Damaged or Lost Packages</h3>
              <p>If your package arrives damaged or is lost in transit, contact us within 7 days of delivery date with photographic evidence. We will work with the carrier to investigate and provide a replacement or refund.</p>
            </div>
          </div>
        );

      case 'refund-policy':
        return (
          <div style={{marginTop: '2rem', lineHeight: '1.8'}}>
            <div>
              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>30-Day Money-Back Guarantee</h3>
              <p>We stand behind Dragon Energy. If you're not completely satisfied with your purchase within 30 days of receipt, we'll refund your money, no questions asked.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>How to Request a Refund</h3>
              <ol style={{marginLeft: '1.5rem'}}>
                <li>Contact our customer support team at support@dragonenergy.com</li>
                <li>Provide your order number and reason for refund</li>
                <li>We'll provide you with a return shipping label</li>
                <li>Ship the unopened or partially used product back to us</li>
                <li>Once received and verified, your refund will be processed within 5-7 business days</li>
              </ol>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Refund Eligibility</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li>Purchases made within the last 30 days</li>
                <li>Products must be in original, unopened packaging (partial use acceptable)</li>
                <li>All accessories and documentation included</li>
                <li>No signs of misuse or damage beyond normal wear</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Non-Refundable Items</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li>Opened and consumed products (health and safety)</li>
                <li>Items purchased more than 30 days ago</li>
                <li>Products damaged due to customer mishandling</li>
                <li>Orders marked as final sale or clearance</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Refund Processing</h3>
              <p>Refunds will be issued to the original payment method. Please allow 5-7 business days for the refund to appear in your account.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Defective Products</h3>
              <p>If you receive a defective or damaged product, contact us immediately. We'll replace it or issue a full refund without requiring a return.</p>
            </div>
          </div>
        );

      case 'privacy-agreement':
        return (
          <div style={{marginTop: '2rem', lineHeight: '1.8'}}>
            <div>
              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Introduction</h3>
              <p>Dragon Energy ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Agreement explains how we collect, use, disclose, and otherwise process your information.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Information We Collect</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li><strong>Contact Information:</strong> Name, email address, phone number, shipping address</li>
                <li><strong>Payment Information:</strong> Credit card details (processed securely, never stored)</li>
                <li><strong>Usage Data:</strong> IP address, browser type, pages visited, time spent on site</li>
                <li><strong>Device Information:</strong> Device type, operating system, unique device identifiers</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>How We Use Your Information</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li>Process and fulfill your orders</li>
                <li>Send transactional communications</li>
                <li>Respond to customer inquiries</li>
                <li>Improve our website and services</li>
                <li>Personalize your experience</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Information Sharing</h3>
              <p>We do not sell, trade, or rent your personal information. We may share information with third-party service providers, legal authorities when required, and business partners with your consent.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Data Security</h3>
              <p>We implement industry-standard security measures to protect your information, including SSL encryption and secure payment processing.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Your Rights</h3>
              <ul style={{marginLeft: '1.5rem'}}>
                <li><strong>Access:</strong> Request access to your personal information</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your data</li>
                <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications</li>
              </ul>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Cookies</h3>
              <p>Our website uses cookies to enhance your experience. You can control cookie preferences through your browser settings.</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Contact Us</h3>
              <p>For privacy inquiries, contact us at privacy@dragonenergy.com</p>

              <h3 style={{marginTop: '1.5rem', marginBottom: '0.75rem'}}>Policy Updates</h3>
              <p>We may update this Privacy Agreement from time to time. Effective Date: January 1, 2024</p>
            </div>
          </div>
        );

      default:
        return <div style={{marginTop: '2rem'}}><p>Page not found.</p></div>;
    }
  };

  return (
    <div style={{minHeight: '100vh', background: '#000', color: '#fff', paddingTop: '2rem', paddingBottom: '3rem'}}>
      <button onClick={() => router.back()} style={{marginLeft: '1rem', marginBottom: '1rem', padding: '0.5rem 1rem', background: 'rgba(255,42,0,0.2)', border: '1px solid #ff2a00', color: '#ff2a00', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem'}}>
        <ArrowLeft size={18} />
        Back
      </button>

      <div style={{maxWidth: '1200px', margin: '0 auto', padding: '0 1rem'}}>
        <div style={{textAlign: 'center', marginBottom: '3rem'}}>
          <Flame size={40} color="#ff2a00" style={{margin: '0 auto 1rem'}} />
          <h1 style={{fontSize: '2.5rem', marginBottom: '0.5rem', margin0: '0'}}>{getTitles()}</h1>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}
