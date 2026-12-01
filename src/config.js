export const business = {
  name: 'Veloz',
  whatsapp: '5354116618',
  phoneDisplay: '+53 54116618',
};
export const whatsappLink = (message) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
