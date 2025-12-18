import { useState } from 'react';
import { indexBatch, ContentToIndex } from '../services/indexer';
import styles from './SampleData.module.css';

const sampleDocuments: ContentToIndex[] = [
  {
    title: 'Password Reset',
    content:
      'To reset your password, click the forgot password link on the login page and follow the email instructions. You will receive a password reset link within 5 minutes.',
  },
  {
    title: 'Account Security',
    content:
      'Enable two-factor authentication in your security settings to protect your account from unauthorized access. You can use an authenticator app or SMS verification.',
  },
  {
    title: 'Billing FAQ',
    content:
      'You can update your payment method or cancel your subscription from the billing section in account settings. Cancellations take effect at the end of your billing period.',
  },
  {
    title: 'Getting Started Guide',
    content:
      'Welcome to our platform! Start by creating your profile, then explore the dashboard to discover all available features. Our onboarding wizard will guide you through the basics.',
  },
  {
    title: 'API Documentation',
    content:
      'Our REST API uses JSON for request and response bodies. All endpoints require authentication via Bearer token. Rate limits are 100 requests per minute for free plans.',
  },
  {
    title: 'Data Export',
    content:
      'You can export your data at any time from the settings page. We support CSV, JSON, and PDF formats. Large exports may take a few minutes to process.',
  },
  {
    title: 'Contact Support',
    content:
      'Need help? Reach our support team via email at support@example.com or use the live chat feature available Monday through Friday, 9 AM to 6 PM EST.',
  },
  {
    title: 'Privacy Policy',
    content:
      'We take your privacy seriously. Your personal data is encrypted at rest and in transit. We never sell your information to third parties or use it for advertising.',
  },
];

interface SampleDataProps {
  onDataLoaded: () => void;
  disabled?: boolean;
}

export function SampleData({ onDataLoaded, disabled }: SampleDataProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const handleLoadSampleData = async () => {
    setIsLoading(true);
    setProgress({ current: 0, total: sampleDocuments.length });

    try {
      await indexBatch(sampleDocuments, (current, total) => {
        setProgress({ current, total });
      });
      onDataLoaded();
    } finally {
      setIsLoading(false);
      setProgress({ current: 0, total: 0 });
    }
  };

  return (
    <div className={styles.container}>
      <button
        className={styles.button}
        onClick={handleLoadSampleData}
        disabled={isLoading || disabled}
      >
        {isLoading
          ? `Loading... (${progress.current}/${progress.total})`
          : 'Load Sample Documents'}
      </button>
      <span className={styles.hint}>
        Add {sampleDocuments.length} example documents for testing
      </span>
    </div>
  );
}
