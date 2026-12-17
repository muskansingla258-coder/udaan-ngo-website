import React from 'react';
import { Shield } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

export default function Privacy() {
  useDocumentTitle('Privacy Policy');

  return (
    <main className="legal-page">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
      <section className="section-padding">
        <div className="container legal-container">
          <span className="badge-pill badge-orange">Data Protection & Privacy</span>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-date">Last Updated: October 2026</p>

          <div className="legal-body">
            <h3>1. Our Commitment to Privacy</h3>
            <p>
              Udaan Child Welfare Foundation ("Udaan", "we", "our") is dedicated to protecting the privacy of our donors, volunteers, partners, and children. We adhere strictly to applicable Indian data privacy regulations and ethical humanitarian principles.
            </p>

            <h3>2. Child Protection & Anonymization</h3>
            <p>
              Under no circumstances do we publish real full names, addresses, or sensitive identifying data of child beneficiaries. All beneficiary stories and photographs on this academic demonstration platform are simulated or shared with verified legal guardian consent for child advocacy.
            </p>

            <h3>3. Information We Collect</h3>
            <p>
              When you submit a contact inquiry, newsletter signup, volunteer application, or partnership proposal, we may collect your name, email address, phone number, and organization affiliation. These are stored locally in your browser storage (localStorage) on this demonstration website.
            </p>

            <h3>4. Use of Demonstration Data</h3>
            <p>
              This website is an educational front-end engineering platform. All financial and donation forms are simulated interactions; no payment card details are stored or transmitted.
            </p>

            <h3>5. Contact for Privacy Inquiries</h3>
            <p>
              For questions regarding privacy, please contact: <strong>privacy@udaanfoundation.org</strong>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
