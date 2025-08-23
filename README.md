# Sea-Food App

## Project Overview
Sea-Food App is a simple Next.js 15 application with public and protected pages. Users can view the landing page, check product details, and after login, access a protected page to add new products. Authentication is implemented using **NextAuth.js**.

## Features

### Public Pages
1. **Landing Page (`/`)**
   - Includes: Navbar, Hero section, Product Highlights, Footer
   - Navigation to Login and Products
   - No authentication required

2. **Login Page (`/login`)**
   - Login using **Credentials** or **Google social login**
   - Redirects to `/products` after successful login

3. **Product List (`/products`)**
   - Publicly accessible
   - Fetches product list from backend or mock API
   - Each product shows: Name, Description, Price, Details button

4. **Product Details (`/products/[id]`)**
   - Publicly accessible
   - Shows full product details

### Protected Pages
1. **Add Product (`/dashboard/add-product`)**
   - Accessible only after login
   - Form to add a new product
   - Redirects unauthenticated users to login page

### Optional Enhancements
- Loading spinner on form submission
- Toast message on successful product addition
- Light/Dark theme toggle

## Technologies Used
- **Next.js 15** (App Router)
- **NextAuth.js** for authentication
- **React.js**, **Tailwind CSS**
- Route Handlers (`/api`) or Express.js server for backend data

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dev-ratul/Sea-Food-Client
   cd sea-food-app
