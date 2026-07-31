# 🍕 FreshBite - Online Food Ordering Platform

**Task ID:** WD-EC-001  
**Student Code:** DAS005062  
**Industry:** Food & Restaurant  
**Company:** Data Alcott Systems  
**Internship:** Free Web Development Internship Online

**Task Link:** [https://www.freeinternships.in/blog/](https://www.freeinternships.in/blog/)

---

## 📋 Project Overview

FreshBite is a fully functional online food ordering platform where users can browse restaurants, explore menus, add items to cart, and place orders for delivery. This project simulates a real-world food delivery e-commerce website built with HTML5, CSS3, and JavaScript.

## 🚀 Live Demo

**Live Website:** [View Live Site](https://your-username.github.io/freshbite-food-ordering)

> Replace with your deployed URL after hosting on GitHub Pages / Netlify / Vercel

## 📺 Demo Video

**YouTube Demo:** [Watch Demo Video](https://youtube.com/your-video-link)

> Upload your 3-5 minute demo video and add the link here

## ✨ Features

### Core Features
- ✅ Restaurant Categories with icons
- ✅ Food Menu Display with images and descriptions
- ✅ Add to Cart functionality
- ✅ Quantity Adjustment (+ / -)
- ✅ Price Calculation (subtotal, delivery, discount, total)
- ✅ Order Summary
- ✅ Checkout Process with form validation
- ✅ User Login/Register (Simulated with localStorage)

### Bonus Features
- ✅ Dietary Filters (Veg, Non-Veg, Vegan, Gluten-Free)
- ✅ Delivery Time Selection (ASAP / Schedule)
- ✅ Order Tracking (Simulated with status steps)
- ✅ Customer Reviews & Ratings
- ✅ Special Offers & Coupons (FRESH50, FREEDEL, WEEKEND100)
- ✅ Wishlist functionality
- ✅ Payment Gateway Simulation (COD, UPI, Card)
- ✅ Restaurant filters (cuisine, rating, price)
- ✅ Search functionality
- ✅ Responsive design with hamburger menu
- ✅ Data persistence with localStorage

## 📄 Pages Included

| Page | Description |
|------|-------------|
| Home | Hero banner, categories, featured dishes, special offers |
| Restaurant Listing | Grid view with filters (cuisine, rating, price) |
| Menu | Food items with dietary tags and search |
| Product Detail | Modal with ingredients, nutrition, reviews |
| Shopping Cart | Items list, quantity control, coupon codes |
| Checkout | Address, delivery time, payment method |
| User Account | Profile, order history, wishlist, tracking |
| Login/Register | Simulated authentication |
| About Us | Story, team, awards |
| Contact Us | Location map, hours, contact form |

## 🎨 Design Guidelines

| Criteria | Implementation |
|----------|----------------|
| Color Scheme | Warm Orange (#FF6B35), Cream (#FFF8F0), Dark Brown (#2D1B12) |
| Typography | Fredoka (headings), Nunito (body) |
| Vibe | Cozy, delicious, inviting |
| Layout | Clean, modern, food-focused |
| Responsive | Mobile-first with hamburger menu |

## 🛠️ Technologies Used

- **HTML5** – Semantic structure and content
- **CSS3** – Styling, animations, responsive design
- **JavaScript (ES6+)** – Interactivity and data management
- **Font Awesome** – Icons
- **Google Fonts** – Typography
- **localStorage** – Data persistence (no database required)

## 📁 Project Structure

```
freshbite-food-ordering/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete styling and responsive design
├── script.js           # JavaScript functionality and data
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or database required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/freshbite-food-ordering.git
   cd freshbite-food-ordering
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   ```

3. **Access the website**
   - Open `http://localhost:8000` in your browser

## 💾 Data Storage

This project uses JavaScript arrays/objects for data management (no database):

```javascript
// Food items stored in JavaScript array
const foodItems = [
    { id: 1, name: "Margherita Pizza", price: 399, category: "Pizza", veg: true },
    // ... more items
];

// Cart, orders, and user data stored in localStorage
localStorage.setItem('freshbite_cart', JSON.stringify(cart));
```

## 🎟️ Coupon Codes

| Code | Discount |
|------|----------|
| FRESH50 | 50% off up to ₹150 (min ₹200) |
| FREEDEL | Free delivery (min ₹499) |
| WEEKEND100 | Flat ₹100 off (min ₹400) |

## 📱 Screenshots

### Desktop Views
- Home Page
- Menu Page
- Cart Page
- Checkout Page

### Mobile Views
- Home (Mobile)
- Menu (Mobile)
- Cart (Mobile)

> Add your screenshots to a `/screenshots` folder

## 📖 Learning Outcomes

Through this project, I learned:

1. **HTML5 Semantic Structure** – Using proper semantic tags for accessibility and SEO
2. **CSS3 Advanced Styling** – CSS Grid, Flexbox, animations, and responsive design
3. **JavaScript DOM Manipulation** – Dynamic content rendering and event handling
4. **State Management** – Managing cart, user, and order data with localStorage
5. **Form Validation** – Client-side validation for checkout and contact forms
6. **Responsive Design** – Mobile-first approach with media queries
7. **UI/UX Design** – Creating an intuitive food ordering experience

## 🚧 Challenges Faced

1. **Cart State Management** – Implementing add/remove/update quantity while maintaining consistent UI
2. **Responsive Navigation** – Creating a smooth hamburger menu experience
3. **Filter Logic** – Combining multiple filters (diet, search, category) effectively
4. **localStorage Integration** – Persisting data across browser sessions
5. **Modal System** – Building reusable modals for product detail, auth, and order success

## 📤 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select main branch as source
4. Your site will be live at `https://username.github.io/freshbite-food-ordering`

### Netlify
1. Connect your GitHub repository
2. Deploy automatically on push

### Vercel
1. Import project from GitHub
2. Deploy with zero configuration

## 👤 Author

**Student Code:** DAS-EC-001  
**Company:** Data Alcott Systems  
**Website:** [www.dataalcott.com](https://www.dataalcott.com)

## 📞 Contact

- **Email:** mail@freeinternships.in
- **Phone:** +91 96000 95045
- **Website:** [freeinternships.in](https://www.freeinternships.in)

## 📜 License

This project is created as part of the Free Web Development Internship Online by Data Alcott Systems.

---

*"Good food is the foundation of genuine happiness." — Auguste Escoffier*

**Free Web Development Internship Online - Apply Now!** 🍕