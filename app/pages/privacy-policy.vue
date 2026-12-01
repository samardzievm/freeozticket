<template>
  <div class="page-wrapper">
    <LotteryHeader />

    <main class="main-container">
      <div class="offer-card">
        <div class="section-bar">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"
            />
          </svg>
          <span>Privacy Policy</span>
        </div>

        <div class="legal-content">
          <p class="legal-updated">Last updated: November 2026</p>

          <h2>1. Information We Collect</h2>
          <p>
            When you place an order for our Exclusive Lottery Offer, we collect the personal details you provide,
            including your full name, residential address, telephone number, email address, date of birth, and payment
            information.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We use your personal data strictly to:</p>
          <ul>
            <li>Verify that you meet the minimum age requirement of 19 years or older.</li>
            <li>Process your one-time £10.00 payment and issue your two lottery entries.</li>
            <li>Send order confirmations, entry details, and customer service communications.</li>
            <li>Comply with applicable legal, regulatory, and anti-fraud obligations.</li>
          </ul>

          <h2>3. Payment Security</h2>
          <p>
            All payment transactions are encrypted using industry-standard SSL/TLS security protocols. Your card details
            are handled in accordance with Payment Card Industry Data Security Standards (PCI-DSS) and are never sold
            or shared with unauthorised third parties.
          </p>

          <h2>4. Data Retention</h2>
          <p>
            We retain your personal information only for as long as necessary to fulfil your order, manage prize
            notifications, and satisfy legal or accounting requirements.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            You have the right to request access to, correction of, or deletion of your personal data, subject to
            applicable legal obligations. To exercise these rights, please contact our customer support team.
          </p>

          <div class="back-row">
            <NuxtLink to="/" class="back-btn">← Return to Exclusive Offer</NuxtLink>
          </div>
        </div>

        <TrustBadges />
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.legal-content {
  font-size: 14px;
  line-height: 1.65;
  color: #1e293b;
}

.legal-updated {
  font-size: 12.5px;
  color: #64748b;
  margin-bottom: 14px;
}

.legal-content h2 {
  font-size: 15.5px;
  font-weight: 800;
  color: #002060;
  margin: 16px 0 6px;
}

.legal-content p {
  margin-bottom: 10px;
}

.legal-content ul {
  margin: 0 0 12px 20px;
}

.legal-content li {
  margin-bottom: 5px;
}

.back-row {
  margin: 20px 0 6px;
}

.back-btn {
  display: inline-block;
  background: linear-gradient(180deg, #003b99 0%, #002060 100%);
  color: #ffffff;
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 700;
  padding: 9px 18px;
  border-radius: 7px;
  transition: filter 0.15s ease;
}

.back-btn:hover {
  filter: brightness(1.12);
}
</style>
