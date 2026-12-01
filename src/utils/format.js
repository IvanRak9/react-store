const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export const formatPrice = (value) => currency.format(value)

// Price before discount, e.g. 9.99 with 10% off -> 11.10
export const originalPrice = (price, discountPercentage) =>
  discountPercentage ? price / (1 - discountPercentage / 100) : price

export const capitalize = (text = '') => text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, ' ')
