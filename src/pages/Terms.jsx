import React from 'react';
import { FileText } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Breadcrumbs from '../components/Breadcrumbs';
import './Legal.css';

export default function Terms() {
  useDocumentTitle('Terms of Use');

  return (
    <main className="legal-page">
      <Breadcrumbs items={[{ label: 'Terms of Use' }]} />
      <section className="section-padding">
        <div className="container legal-container">
          <span className="badge-pill badge-orange">Platform Guidelines</span>
          <h1 className="legal-title">Terms of Use</h1>
          <p className="legal-date">Last Updated: October 2026</p>

          <div className="legal-body">
            <h3>1. Academic Project Nature</h3>
            <p>
              This website is developed as an academic project for Front End Engineering-II evaluation. The names, demonstration metrics, and financial figures are intended exclusively for academic showcase and do not represent a commercial solicitation.
            </p>

            <h3>2. Intellectual Property & Open Resources</h3>
            <p>
              All educational articles, illustrations, and UI designs are crafted for child advocacy education. Books discovered via the Open Library tab remain the intellectual property of their respective authors and publishers under public metadata licensing.
            </p>

            <h3>3. Code of Conduct for Volunteers</h3>
            <p>
              All volunteers and community participants must adhere to our zero-tolerance Child Safeguarding Policy. Any inappropriate conduct, harassment, or unauthorized solicitation will lead to immediate de-registration.
            </p>

            <h3>4. Disclaimers</h3>
            <p>
              This website is provided on an "as is" demonstration basis without warranties of uninterrupted uptime or external API availability.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
