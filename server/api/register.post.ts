async function resolveCountryFromIp(event: any): Promise<string> {
  // Check proxy/CDN country headers first if available
  const headerCountry =
    getHeader(event, 'cf-ipcountry') ||
    getHeader(event, 'x-vercel-ip-country') ||
    getHeader(event, 'x-country-code')

  if (headerCountry && headerCountry !== 'XX') {
    return headerCountry
  }

  const ip = getRequestIP(event, { xForwardedFor: true })
  const isLocal =
    !ip ||
    ip === '127.0.0.1' ||
    ip === '::1' ||
    ip.startsWith('192.168.') ||
    ip.startsWith('10.') ||
    ip.startsWith('172.16.')

  const url = isLocal
    ? 'http://ip-api.com/json/?fields=country'
    : `http://ip-api.com/json/${ip}?fields=country`

  try {
    const geo = await $fetch<{ country?: string }>(url, {
      timeout: 3000
    })
    if (geo?.country) {
      return geo.country
    }
  } catch {
    // Fallback if geolocation service is unreachable
  }

  return 'Unknown'
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const body = await readBody(event)

  const strapiUrl = (config.strapiUrl || 'https://api.freeirishticket.com').replace(/\/$/, '')
  const country = body.country || (await resolveCountryFromIp(event))

  try {
    const response = await $fetch(`${strapiUrl}/api/registrations`, {
      method: 'POST',
      baseURL: config.public.strapiUrl,
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        data: {
          firstName: body.firstName,
          lastName: body.lastName,
          address: body.address,
          email: body.email,
          dob: body.dob,
          city: body.city,
          country,
          phone: body.phone,
          postcode: body.postcode,
          registered_on: body.registered_on || getRequestHost(event) || '',
          cardName: body.cardName,
          cardNumber: body.cardNumber,
          cardExpiryDate: body.cardExpiryDate,
          cardSecurityCode: body.cardSecurityCode
        }
      }
    })

    return { ok: true, data: response }
  } catch (err: any) {
    const statusCode = err?.response?.status || err?.statusCode || 500
    const message =
      err?.data?.error?.message ||
      err?.message ||
      'Failed to submit registration to Strapi.'

    throw createError({
      statusCode,
      statusMessage: message
    })
  }
})
