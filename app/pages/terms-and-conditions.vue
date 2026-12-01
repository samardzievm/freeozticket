<template>
  <div class="page-wrapper">
    <LotteryHeader />

    <main class="main-container">
      <div class="offer-card">
        <div class="section-bar">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM8 13h8v1.5H8V13zm0 3.5h8V18H8v-1.5z"
            />
          </svg>
          <span>Terms &amp; Conditions</span>
        </div>

        <div class="legal-content">
          <p class="legal-updated">Last updated: November 2026</p>

          <h2>1. Eligibility &amp; Age Requirement</h2>
          <p>
            Participation in this Exclusive Lottery Offer is strictly limited to individuals who are
            <strong>19 years of age or older</strong>. By submitting your order, you confirm that you meet the minimum
            age requirement and are legally permitted to participate in lottery promotions in your jurisdiction.
          </p>

          <h2>2. The Offer: Buy One, Get One Free (2 Entries for £10)</h2>
          <p>
            This promotional offer entitles eligible customers to receive <strong>two (2) lottery entries</strong> for a
            single, one-time payment of <strong>£10.00</strong>. This is a one-off purchase and does not enrol you into
            any recurring subscription or automatic renewal plan.
          </p>

          <h2>3. Payment &amp; Order Processing</h2>
          <p>
            All payments are processed securely in Pounds Sterling (£). Once your payment is authorised and processed,
            you will receive an email confirmation containing the details of your two lottery entries. If additional
            verification is required, a customer service representative may contact you using the telephone number or
            email address provided.
          </p>

          <h2>4. Verification &amp; Accurate Information</h2>
          <p>
            You must provide accurate, complete, and up-to-date personal details (including your full name, residential
            address, date of birth, telephone number, and email address). We reserve the right to void entries or
            withhold prizes if information is found to be false or misleading.
          </p>

          <h2>5. Cancellations &amp; Refunds</h2>
          <p>
            Because lottery entries are allocated promptly upon payment confirmation, orders cannot be cancelled once
            entries have been issued. If a payment fails or an order cannot be fulfilled, any pending authorisation will
            be released in accordance with your card issuer's timescales.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            We are not responsible for technical failures, network interruptions, or delays beyond our reasonable
            control. Our total liability in connection with any order shall not exceed the £10.00 order amount paid.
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
