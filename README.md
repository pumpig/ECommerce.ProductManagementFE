# Product Management Frontend

## Overview

This is the frontend for the Product Management system, built using React 18 with Vite.
It integrates with the backend APIs to manage products, including listing, search, create/edit, and delete.

## Tech Stack

* React 18 + Vite
* pnpm as package manager
* Axios for API calls
* React Query / Redux Toolkit for state management
* Yup for form validation
* Lodash for data manipulation and debounce
* Material UI / plain CSS for UI

## Prerequisites

* Node.js >= 18
* pnpm
* Backend API running

## Setup

1. Clone repository:

```bash
git clone https://github.com/pumpig/ECommerce.ProductManagementFE
cd frontend
```

2. Install dependencies:

```bash
pnpm install
```

3. Run the project:

```bash
pnpm dev
```

4. The app will be available at:

```
http://localhost:5173
```

## Features

* Product List & Search (with debounce)
* Product Detail view
* Add / Edit Product Form with Yup validation
* File upload for product images
* Optimistic UI updates for stock/price changes

## Future Improvements

* Offline support (PWA)
* Advanced search/filter
* Cloud storage for images
* Theme / dark mode support
