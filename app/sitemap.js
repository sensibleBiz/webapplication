
export default function sitemap() {
  const baseUrl = "https://sensible.biz"
  const currentDate = new Date()

  // For dynamic product pages, you would typically fetch these from your database
  // This is a placeholder for your dynamic [id] pages
  const productIds = ["edDAUNrAyHkbn089vaHa", "jmu9CjLWvMimASKJA6Hv", "oAYRJwJnAAUPPO6Fana3"] // Replace with actual product IDs

  // Generate product detail page entries
  const productDetailPages = productIds.map((id) => ({
    url: `${baseUrl}/product/${id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.7,
  }))

  return [
    // Main pages
    {
      url: `${baseUrl}/home`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/aboutus`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contactus`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Product pages
    {
      url: `${baseUrl}/products/crm-software`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/elitepro`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/kiosk`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/parkingApp`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/sensible10`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/sensibleDualPos`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/sensibleIMI`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/sensiblePHI`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products/sensibleRTP`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Include dynamic product detail pages
    ...productDetailPages,
  ]
}

