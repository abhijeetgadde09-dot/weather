## Cirrus Weatherdesk

A compact SaaS-style weather console built with React and Vite on top of the [Weatherstack API](https://docs.apilayer.com/weatherstack/docs/api-documentation?utm_source=WeatherstackHomePage&utm_medium=Referral).

### Features

- **Endpoints**: Explore `current`, `forecast`, `historical`, `marine`, and `locations` endpoints.
- **Search & autocomplete**: Query by city, region, IP, or coordinates, backed by the Weatherstack locations endpoint.
- **Filters**: Adjust units (metric, imperial, scientific), language, forecast horizon, and historical date windows.
- **Glassmorphic layout**: Realistic dark SaaS UI with layered glass panels and focused typography.

### Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure your Weatherstack key**

   - Copy `.env.example` to `.env`:

     ```bash
     cp .env.example .env
     ```

   - Replace `your_weatherstack_access_key_here` with your actual key from the Weatherstack dashboard.

3. **Run the app**

   ```bash
   npm run dev
   ```

   Then open the printed `http://localhost:5173` URL in your browser.

### Notes

- This UI assumes your Weatherstack plan exposes `current`, `forecast`, `historical`, `marine`, and `locations` endpoints as documented in the official guide.
- All calls are made directly from the browser to `https://api.weatherstack.com` using the `access_key` query parameter as described in the Weatherstack docs and search results (`https://weatherstack.com/documentation` and related pages).
