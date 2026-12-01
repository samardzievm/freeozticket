<template>
  <footer class="site-footer">
    <nav class="footer-nav" aria-label="Legal and Responsible Play">
      <NuxtLink to="/terms-and-conditions" class="footer-link">Terms &amp; Conditions</NuxtLink>
      <span class="footer-sep" aria-hidden="true">|</span>
      <NuxtLink to="/privacy-policy" class="footer-link">Privacy Policy</NuxtLink>
      <span class="footer-sep" aria-hidden="true">|</span>
      <NuxtLink to="/responsible-play" class="footer-link">Responsible Play</NuxtLink>
    </nav>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 18px 16px 8px;
  text-align: center;
}

.footer-nav {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.footer-link {
  color: #ffffff;
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 0.15s ease;
}

.footer-link:hover {
  color: #fde047;
}

.footer-sep {
  color: rgba(255, 255, 255, 0.65);
  font-size: 13px;
}
</style>
