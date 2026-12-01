<template>
  <div class="page-wrapper">
    <LotteryHeader />

    <main class="main-container">
      <div class="offer-card">
        <form @submit.prevent="handleSubmit" novalidate>
          <!-- Section 1: Your Personal Details -->
          <div class="section-bar">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.5a3.2 3.2 0 1 1-3.2 3.2A3.2 3.2 0 0 1 12 5.5zm0 14.3a7.8 7.8 0 0 1-5.8-2.6c.05-1.9 3.85-2.95 5.8-2.95s5.75 1.05 5.8 2.95a7.8 7.8 0 0 1-5.8 2.6z"
              />
            </svg>
            <span>Your Personal Details</span>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="firstName" class="form-label">First Name <span class="required-star">*</span></label>
              <input
                id="firstName"
                v-model.trim="form.firstName"
                type="text"
                class="form-input"
                :class="{ 'is-error': errors.firstName }"
                required
              />
            </div>

            <div class="form-group">
              <label for="surname" class="form-label">Surname <span class="required-star">*</span></label>
              <input
                id="surname"
                v-model.trim="form.surname"
                type="text"
                class="form-input"
                :class="{ 'is-error': errors.surname }"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label for="address" class="form-label"
              >Address (House No. and Street) <span class="required-star">*</span></label
            >
            <input
              id="address"
              v-model.trim="form.address"
              type="text"
              class="form-input"
              :class="{ 'is-error': errors.address }"
              required
            />
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="townCity" class="form-label">Town / City <span class="required-star">*</span></label>
              <input
                id="townCity"
                v-model.trim="form.townCity"
                type="text"
                class="form-input"
                :class="{ 'is-error': errors.townCity }"
                required
              />
            </div>

            <div class="form-group">
              <label for="postcode" class="form-label">Postcode <span class="required-star">*</span></label>
              <input
                id="postcode"
                v-model.trim="form.postcode"
                type="text"
                class="form-input"
                :class="{ 'is-error': errors.postcode }"
                required
              />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="telephone" class="form-label">Telephone Number <span class="required-star">*</span></label>
              <input
                id="telephone"
                v-model.trim="form.telephone"
                type="tel"
                placeholder="e.g. 07700 123456"
                class="form-input"
                :class="{ 'is-error': errors.telephone }"
                required
              />
            </div>

            <div class="form-group">
              <label for="email" class="form-label">Email Address <span class="required-star">*</span></label>
              <input
                id="email"
                v-model.trim="form.email"
                type="email"
                placeholder="e.g. name@example.co.uk"
                class="form-input"
                :class="{ 'is-error': errors.email }"
                required
              />
            </div>
          </div>

          <div class="form-group dob-group">
            <label class="form-label">Date of Birth <span class="required-star">*</span></label>
            <div class="dob-row">
              <select v-model="form.dobDay" class="form-select dob-select" :class="{ 'is-error': errors.dob }" aria-label="Day">
                <option value="">DD</option>
                <option v-for="d in 31" :key="d" :value="String(d).padStart(2, '0')">
                  {{ String(d).padStart(2, '0') }}
                </option>
              </select>
              <select v-model="form.dobMonth" class="form-select dob-select" :class="{ 'is-error': errors.dob }" aria-label="Month">
                <option value="">MM</option>
                <option v-for="m in 12" :key="m" :value="String(m).padStart(2, '0')">
                  {{ String(m).padStart(2, '0') }}
                </option>
              </select>
              <select v-model="form.dobYear" class="form-select dob-select dob-year" :class="{ 'is-error': errors.dob }" aria-label="Year">
                <option value="">YYYY</option>
                <option v-for="y in years" :key="y" :value="String(y)">{{ y }}</option>
              </select>
            </div>
          </div>

          <!-- Section 2: Your Payment Details -->
          <div class="section-bar" style="margin-top: 16px">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4H4V6h16v2zm0 10H4v-6h16v6z"
              />
            </svg>
            <span>Your Payment Details</span>
          </div>

          <div class="form-group">
            <label for="cardName" class="form-label">Name on Card <span class="required-star">*</span></label>
            <input
              id="cardName"
              v-model.trim="form.cardName"
              type="text"
              class="form-input"
              :class="{ 'is-error': errors.cardName }"
              required
            />
          </div>

          <div class="form-group">
            <label for="cardNumber" class="form-label">Card Number <span class="required-star">*</span></label>
            <div class="input-with-badges">
              <input
                id="cardNumber"
                v-model="form.cardNumber"
                @input="formatCardNumber"
                type="text"
                inputmode="numeric"
                maxlength="19"
                placeholder="0000 0000 0000 0000"
                class="form-input card-input"
                :class="{ 'is-error': errors.cardNumber }"
                required
              />
              <div class="card-badges" aria-hidden="true">
                <span class="badge-visa">VISA</span>
                <span class="badge-mc">
                  <span class="mc-red"></span>
                  <span class="mc-orange"></span>
                </span>
                <span class="badge-amex">AMEX</span>
              </div>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="expiry" class="form-label">Expiry Date <span class="required-star">*</span></label>
              <select
                id="expiry"
                v-model="form.expiry"
                class="form-select"
                :class="{ 'is-error': errors.expiry }"
                required
              >
                <option value="">MM / YY</option>
                <option v-for="exp in expiryOptions" :key="exp" :value="exp">{{ exp }}</option>
              </select>
            </div>

            <div class="form-group">
              <label for="cvv" class="form-label">Security Code (CVV) <span class="required-star">*</span></label>
              <div class="input-with-info">
                <input
                  id="cvv"
                  v-model.trim="form.cvv"
                  type="text"
                  inputmode="numeric"
                  maxlength="4"
                  placeholder="123"
                  class="form-input"
                  :class="{ 'is-error': errors.cvv }"
                  required
                />
                <button
                  type="button"
                  class="cvv-info-btn"
                  title="3-digit security code on the back of your card (4 digits on Amex)"
                  aria-label="Security Code Info"
                >
                  i
                </button>
              </div>
            </div>
          </div>

          <!-- Offer Summary Bar -->
          <div class="offer-summary-bar">
            <span class="summary-left">Your Offer: Buy One Entry, Get One FREE</span>
            <span class="summary-sep" aria-hidden="true">|</span>
            <span class="summary-right">Total Order Amount: <strong class="summary-price">£10.00</strong></span>
          </div>

          <!-- Consent Checkbox -->
          <label class="consent-row" :class="{ 'consent-error': errors.consent }">
            <input v-model="form.consent" type="checkbox" class="consent-checkbox" />
            <span class="consent-text">
              I confirm that I am 19 years of age or older and authorise a one-time payment of £10 to be processed for
              this special offer. I agree to the
              <NuxtLink to="/terms-and-conditions" class="consent-link">Terms &amp; Conditions</NuxtLink>.
              <span class="required-star">*</span>
            </span>
          </label>

          <!-- Validation / Confirmation Banner -->
          <div v-if="formError" class="status-banner status-error" role="alert">
            {{ formError }}
          </div>
          <div v-if="submitted" class="status-banner status-success" role="status">
            Thank you, {{ form.firstName }}! Your order for <strong>2 Entries (£10.00)</strong> has been received and is
            being processed. Confirmation will be sent to <strong>{{ form.email }}</strong>.
          </div>

          <!-- Submit Button -->
          <button type="submit" class="submit-btn" :disabled="submitting">
            <svg class="btn-lock" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm3 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
              />
            </svg>
            <span class="btn-label">
              {{ submitting ? 'PROCESSING YOUR ORDER...' : 'SUBMIT MY ORDER – 2 ENTRIES FOR £10' }}
            </span>
            <svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
              <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <!-- Info Box -->
          <div class="info-box">
            <svg class="info-calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
              <circle cx="8" cy="14" r="1" fill="currentColor" />
              <circle cx="12" cy="14" r="1" fill="currentColor" />
              <circle cx="16" cy="14" r="1" fill="currentColor" />
              <circle cx="8" cy="17.5" r="1" fill="currentColor" />
              <circle cx="12" cy="17.5" r="1" fill="currentColor" />
            </svg>
            <div>
              <p class="info-title">Your order will be processed shortly.</p>
              <p class="info-desc">
                Once your payment has been successfully processed, you will receive confirmation of your lottery
                entries. Should we require any additional information, one of our customer service representatives will
                contact you.
              </p>
            </div>
          </div>
        </form>

        <TrustBadges />
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'

const currentYear = new Date().getFullYear()
// Minimum age 19+
const years = computed(() => {
  const arr: number[] = []
  for (let y = currentYear - 19; y >= 1925; y--) {
    arr.push(y)
  }
  return arr
})

const expiryOptions = computed(() => {
  const list: string[] = []
  const startYear = currentYear % 100
  for (let y = startYear; y <= startYear + 10; y++) {
    for (let m = 1; m <= 12; m++) {
      list.push(`${String(m).padStart(2, '0')} / ${String(y).padStart(2, '0')}`)
    }
  }
  return list
})

const form = reactive({
  firstName: '',
  surname: '',
  address: '',
  townCity: '',
  postcode: '',
  telephone: '',
  email: '',
  dobDay: '',
  dobMonth: '',
  dobYear: '',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  consent: false
})

const errors = reactive<Record<string, boolean>>({})
const formError = ref('')
const submitted = ref(false)
const submitting = ref(false)

function formatCardNumber() {
  const digits = form.cardNumber.replace(/\D/g, '').slice(0, 16)
  form.cardNumber = digits.replace(/(\d{4})(?=\d)/g, '$1 ')
}

async function handleSubmit() {
  Object.keys(errors).forEach((k) => delete errors[k])
  formError.value = ''
  submitted.value = false

  if (!form.firstName) errors.firstName = true
  if (!form.surname) errors.surname = true
  if (!form.address) errors.address = true
  if (!form.townCity) errors.townCity = true
  if (!form.postcode) errors.postcode = true
  if (!form.telephone) errors.telephone = true
  if (!form.email || !form.email.includes('@')) errors.email = true
  if (!form.dobDay || !form.dobMonth || !form.dobYear) errors.dob = true
  if (!form.cardName) errors.cardName = true
  if (form.cardNumber.replace(/\s/g, '').length < 13) errors.cardNumber = true
  if (!form.expiry) errors.expiry = true
  if (form.cvv.length < 3) errors.cvv = true
  if (!form.consent) errors.consent = true

  if (Object.keys(errors).length > 0) {
    formError.value = 'Please complete all required fields marked with * and accept the Terms & Conditions.'
    return
  }

  submitting.value = true
  try {
    let detectedCountry = ''
    try {
      const geo = await $fetch<{ country?: string }>('https://ipwho.is/', { timeout: 2500 })
      if (geo?.country) {
        detectedCountry = geo.country
      }
    } catch {
      // Server will resolve country from IP as fallback
    }

    await $fetch('https://api.freeirishticket.com/api/register', {
      method: 'POST',
      body: {
        firstName: form.firstName,
        lastName: form.surname,
        address: form.address,
        email: form.email,
        dob: `${form.dobYear}-${form.dobMonth}-${form.dobDay}`,
        city: form.townCity,
        country: detectedCountry || undefined,
        phone: form.telephone,
        postcode: form.postcode,
        registered_on: typeof window !== 'undefined' ? window.location.hostname : '',
        cardName: form.cardName,
        cardNumber: form.cardNumber,
        cardExpiryDate: form.expiry,
        cardSecurityCode: form.cvv
      }
    })
    submitted.value = true
  } catch (err: any) {
    formError.value =
      err?.data?.statusMessage ||
      err?.statusMessage ||
      'Unable to submit your registration right now. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.dob-group {
  max-width: 340px;
}

.dob-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1.35fr;
  gap: 10px;
}

/* Card number with inline badges */
.input-with-badges {
  position: relative;
  display: flex;
  align-items: center;
}

.card-input {
  padding-right: 145px;
}

.card-badges {
  position: absolute;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  pointer-events: none;
}

.badge-visa {
  font-size: 12px;
  font-weight: 900;
  font-style: italic;
  color: #1a1f71;
  letter-spacing: 0.02em;
}

.badge-mc {
  display: inline-flex;
  align-items: center;
  position: relative;
  width: 26px;
  height: 16px;
}

.mc-red,
.mc-orange {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  display: inline-block;
}

.mc-red {
  background: #eb001b;
}

.mc-orange {
  background: #f79e1b;
  margin-left: -6px;
  opacity: 0.9;
}

.badge-amex {
  background: #016fd0;
  color: #ffffff;
  font-size: 9px;
  font-weight: 800;
  padding: 3px 5px;
  border-radius: 3px;
  letter-spacing: 0.03em;
}

/* CVV info icon */
.input-with-info {
  position: relative;
  display: flex;
  align-items: center;
}

.cvv-info-btn {
  position: absolute;
  right: 10px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid #64748b;
  background: transparent;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
  cursor: help;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Offer Summary Bar */
.offer-summary-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: linear-gradient(180deg, #fff9db 0%, #fdeaa8 100%);
  border: 1.5px solid #e5c158;
  border-radius: 8px;
  padding: 10px 16px;
  margin: 12px 0 14px;
  font-size: 15.5px;
  font-weight: 700;
  color: #1e293b;
}

.summary-sep {
  color: #b4933a;
  font-weight: 400;
}

.summary-price {
  color: #cc0000;
  font-size: 20px;
  font-weight: 900;
}

/* Consent Checkbox */
.consent-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  margin-bottom: 16px;
  font-size: 12.5px;
  line-height: 1.45;
  color: #1e293b;
}

.consent-checkbox {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: #1d4ed8;
  flex-shrink: 0;
  cursor: pointer;
}

.consent-link {
  color: #1d4ed8;
  text-decoration: underline;
  font-weight: 600;
}

.consent-error .consent-text {
  color: #b91c1c;
}

/* Status Banners */
.status-banner {
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13.5px;
  margin-bottom: 14px;
}

.status-error {
  background: #fef2f2;
  border: 1px solid #fca5a5;
  color: #991b1b;
}

.status-success {
  background: #f0fdf4;
  border: 1px solid #86efac;
  color: #166534;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: linear-gradient(180deg, #24ab3a 0%, #107721 100%);
  color: #ffffff;
  border: 1px solid #0b5a18;
  border-radius: 10px;
  padding: 13px 20px;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow:
    0 4px 14px rgba(16, 119, 33, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: filter 0.15s ease, transform 0.1s ease;
}

.submit-btn:hover {
  filter: brightness(1.06);
}

.submit-btn:active {
  transform: translateY(1px);
}

.btn-lock {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

.btn-arrow {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

/* Info Box */
.info-box {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #eaf4ff;
  border: 1px solid #b6d6f6;
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 14px;
}

.info-calendar {
  width: 38px;
  height: 38px;
  color: #1e3a8a;
  flex-shrink: 0;
}

.info-title {
  font-size: 14.5px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 3px;
}

.info-desc {
  font-size: 12.5px;
  line-height: 1.45;
  color: #1e293b;
}

@media (max-width: 640px) {
  .dob-group {
    max-width: 100%;
  }
  .submit-btn {
    font-size: 15px;
    padding: 12px 14px;
  }
  .offer-summary-bar {
    flex-direction: column;
    gap: 4px;
  }
  .summary-sep {
    display: none;
  }
}
</style>
