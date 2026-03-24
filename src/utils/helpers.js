export const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price * 83); // rough USD to INR conversion

export const truncateText = (text, maxLength = 60) =>
  text && text.length > maxLength ? text.slice(0, maxLength) + '…' : text;

export const getDiscountPrice = (price, discountPercent = 15) =>
  (price * (1 + discountPercent / 100)).toFixed(2);

export const starArray = (rating) =>
  Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
