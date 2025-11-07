# Taxi Driver Website

A modern, responsive website for a taxi driver service built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean and professional design with smooth animations
- **Booking Form**: Easy-to-use booking form with validation
- **Service Information**: Detailed sections about services, pricing, and contact information
- **Smooth Navigation**: Smooth scrolling and mobile-friendly navigation menu

## Sections

1. **Hero Section**: Eye-catching landing area with call-to-action buttons
2. **About Section**: Driver information, experience, and key features
3. **Services Section**: Available services (Airport transfers, Hotel transfers, Business travel, etc.)
4. **Pricing Section**: Transparent pricing information
5. **Contact Section**: Booking form and contact information

## Customization

### Update Contact Information

Edit the contact information in `index.html`:
- Phone number: Update the phone number in the contact section and hero buttons
- Email: Update the email address in the contact section
- WhatsApp: Update the WhatsApp number in `script.js` (line with `const whatsappNumber`)

### Update Pricing

Modify the pricing cards in the "Pricing" section of `index.html` to match your rates.

### Update Services

Add or modify services in the "Services" section of `index.html`.

### Colors

The website uses CSS variables for easy color customization. Edit the `:root` section in `styles.css`:
- `--primary-color`: Main brand color (currently orange)
- `--secondary-color`: Secondary color (currently blue)
- `--dark-color`: Dark text color
- `--light-color`: Light background color

## How to Use

1. Open `index.html` in a web browser
2. All files (HTML, CSS, JS) should be in the same directory
3. No build process or dependencies required - it's ready to use!

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Notes

- The booking form currently creates a WhatsApp link. You'll need to update the WhatsApp number in `script.js`
- For production use, you may want to integrate the form with a backend service or email service
- All images/icons are emoji-based for simplicity - you can replace them with actual images if desired

## License

Free to use and modify for your taxi service business.

