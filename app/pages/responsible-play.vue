<template>
  <div class="page-wrapper">
    <LotteryHeader />

    <main class="main-container">
      <div class="offer-card">
        <div class="section-bar">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
            />
          </svg>
          <span>Responsible Play</span>
        </div>

        <div class="legal-content">
          <div class="age-notice-box">
            <strong>19+ Only:</strong> You must be 19 years of age or older to participate in this lottery offer.
          </div>

          <h2>Our Commitment to Responsible Play</h2>
          <p>
            Lottery participation should always be fun, affordable, and entertaining. We are committed to promoting
            responsible play and ensuring our customers stay in control of their spending.
          </p>

          <h2>Tips for Staying in Control</h2>
          <ul>
            <li>Only spend what you can comfortably afford to lose.</li>
            <li>Set a clear budget before participating and stick to it.</li>
            <li>Never chase losses or borrow money to play.</li>
            <li>Balance lottery play with other leisure activities.</li>
          </ul>

          <h2>Need Support?</h2>
          <p>
            If you or someone you know is concerned about gambling habits, free and confidential support is available:
          </p>
          <ul>
            <li><strong>BeGambleAware:</strong> begambleaware.org — Free, confidential advice and support.</li>
            <li><strong>GamCare:</strong> gamcare.org.uk — Call 0808 8020 133 (24/7 helpline).</li>
            <li><strong>Gamblers Anonymous:</strong> gamblersanonymous.org.uk</li>
          </ul>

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

.age-notice-box {
  background: #eaf4ff;
  border: 1px solid #b6d6f6;
  border-radius: 8px;
  padding: 10px 14px;
  color: #002060;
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
