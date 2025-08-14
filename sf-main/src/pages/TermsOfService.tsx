import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-platinum pb-16">
      <div className="bg-oxford-blue text-platinum py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Terms of Service</h1>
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
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Agreement to Terms</h2>
                <p className="mb-4">
                  These Terms of Service ("Terms") govern your access to and use of the SafeAlert website and services. By accessing or using SafeAlert, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our services.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Description of Services</h2>
                <p className="mb-4">
                  SafeAlert provides a platform for tracking, predicting, and responding to natural disasters worldwide. Our services include disaster alerts, prediction tools, emergency SOS features, and related information.
                </p>
                <p>
                  While we strive to provide accurate and timely information, we cannot guarantee the accuracy, reliability, or availability of our services at all times.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">User Responsibilities</h2>
                <p className="mb-3">
                  When using our services, you agree to:
                </p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Provide accurate information when using our services</li>
                  <li>Use our services only for lawful purposes</li>
                  <li>Not misuse the SOS feature for non-emergency situations</li>
                  <li>Not interfere with or disrupt our services</li>
                  <li>Not attempt to gain unauthorized access to our systems</li>
                  <li>Comply with all applicable laws and regulations</li>
                </ul>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Intellectual Property</h2>
                <p className="mb-3">
                  All content, features, and functionality of SafeAlert, including but not limited to text, graphics, logos, designs, and code, are the exclusive property of SafeAlert and are protected by copyright, trademark, and other intellectual property laws.
                </p>
                <p>
                  You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Limitation of Liability</h2>
                <p className="mb-4">
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY LAW, SAFEALERT AND ITS AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATING TO YOUR USE OF OUR SERVICES.</strong>
                </p>
                <p>
                  We do not guarantee that our services will be error-free, uninterrupted, or that defects will be corrected. You use our services at your own risk.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Disclaimer of Warranties</h2>
                <p className="mb-4 font-medium">
                  OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                </p>
                <p>
                  SafeAlert does not warrant that our services will be uninterrupted or error-free, that defects will be corrected, or that our services are free of viruses or other harmful components.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Predictions Disclaimer</h2>
                <p className="mb-4">
                  The flood and disaster predictions provided by SafeAlert are generated based on data analysis and machine learning models. These predictions are estimates and should not be relied upon as factual or definitive.
                </p>
                <p className="mb-4">
                  Always consult official local authorities and emergency services for authoritative information and guidance during a disaster or emergency situation.
                </p>
                <p>
                  SafeAlert and its affiliates disclaim any liability for decisions or actions taken based on these predictions.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Emergency Services</h2>
                <p className="mb-4">
                  SafeAlert is not a replacement for official emergency services. In case of an emergency, you should always contact your local emergency services directly.
                </p>
                <p>
                  While our SOS feature aims to connect users with emergency services, we cannot guarantee immediate response or assistance. Use of this feature is at your own risk.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Modification of Terms</h2>
                <p>
                  We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after any changes constitutes acceptance of the modified Terms.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Termination</h2>
                <p>
                  We may terminate or suspend your access to our services immediately, without prior notice, for any reason, including if you violate these Terms.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
                </p>
              </section>

              <section className="scroll-reveal1">
                <h2 className="text-2xl font-semibold text-oxford-blue mb-4">Contact Us</h2>
                <p>
                  If you have any questions about these Terms, please contact us at <a href="mailto:contact@safealert.in" className="text-charger-yellow hover:underline">contact@safealert.in</a>.
                </p>
              </section>

            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
