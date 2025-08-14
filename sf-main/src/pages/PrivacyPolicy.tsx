
import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-platinum pb-16">
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg opacity-90 max-w-3xl">
            Last updated: April 3, 2024
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <ScrollArea className="h-[60vh]">
            <div className="pr-4 space-y-6">
              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Introduction</h2>
                <p className="mb-4">
                  SafeAlert ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
                </p>
                <p>
                  By accessing or using SafeAlert, you consent to the practices described in this policy. If you do not agree with our policies and practices, please do not use our services.
                </p>
              </section>

              <section className="scroll-reveal2">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Information We Collect</h2>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-medium text-oxford-blue mb-2">Personal Information</h3>
                    <p>
                      We may collect personal information that you voluntarily provide when using our services, including:
                    </p>
                    <ul className="list-disc ml-6 mt-2 space-y-1">
                      <li>Contact information (name, email address, phone number)</li>
                      <li>Location data when using our SOS or alert features</li>
                      <li>Account credentials</li>
                      <li>Feedback and correspondence</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-medium text-oxford-blue mb-2">Automatically Collected Information</h3>
                    <p>
                      When you access our website or services, we may automatically collect certain information, including:
                    </p>
                    <ul className="list-disc ml-6 mt-2 space-y-1">
                      <li>Device information (browser type, operating system, IP address)</li>
                      <li>Usage data (pages visited, time spent on pages, links clicked)</li>
                      <li>Location data (with your consent)</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">How We Use Your Information</h2>
                <p className="mb-3">
                  We may use the information we collect for various purposes, including:
                </p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Providing and improving our services</li>
                  <li>Processing and responding to SOS alerts</li>
                  <li>Sending disaster alerts and notifications</li>
                  <li>Communicating with you about our services</li>
                  <li>Analyzing usage patterns to improve our website and services</li>
                  <li>Protecting against unauthorized access or illegal activity</li>
                  <li>Complying with legal obligations</li>
                </ul>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Sharing Your Information</h2>
                <p className="mb-3">
                  We may share your information with:
                </p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>
                    <strong>Emergency Services:</strong> When you use our SOS feature, we may share your location and information with emergency responders.
                  </li>
                  <li>
                    <strong>Service Providers:</strong> Third-party vendors who perform services on our behalf, such as hosting, data analysis, and customer service.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> If required by law or to protect our rights, safety, or property.
                  </li>
                </ul>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Your Choices</h2>
                <p className="mb-3">
                  You have certain rights and choices regarding your personal information:
                </p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Access, update, or delete your personal information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Disable location tracking (though this may limit certain features)</li>
                  <li>Manage cookie preferences</li>
                </ul>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Children's Privacy</h2>
                <p>
                  Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at <a href="mailto:contact@safealert.in" className="text-charger-yellow hover:underline">contact@safealert.in</a>.
                </p>
              </section>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
