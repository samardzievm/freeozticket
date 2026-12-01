<template>
  <div class="trust-strip">
    <div class="trust-item">
      <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
        <path d="M9 12l2 2 4-4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>Secure<br />Payment</span>
    </div>

    <div class="trust-item">
      <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        <circle cx="12" cy="16" r="1.2" fill="currentColor" />
      </svg>
      <span>Your Information<br />Is Protected</span>
    </div>

    <div class="trust-item">
      <div class="age-badge" aria-hidden="true">19+</div>
      <span>Must Be 19 Years<br />or Older to Participate</span>
    </div>
  </div>
</template>

<style scoped>
.age-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  color: #0f172a;
  flex-shrink: 0;
}
</style>
