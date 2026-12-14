# RideNow

A ride-hailing app for passengers and drivers, with an Express API and an admin panel.

> Based on [Aqeel201/skarduride-v2](https://github.com/Aqeel201/skarduride-v2) by Aqeel Ahmed, released under the MIT License. Renamed and polished by Vazir Singh.

## Screenshots

<p>
  <img src="docs/screenshots/01-login.png" width="220" />
  <img src="docs/screenshots/03-home.png" width="220" />
  <img src="docs/screenshots/05-fares.png" width="220" />
  <img src="docs/screenshots/07-accepted.png" width="220" />
  <img src="docs/screenshots/09-rate.png" width="220" />
  <img src="docs/screenshots/10-history.png" width="220" />
</p>

## Features

- Passenger ride booking with pickup and drop-off on a map
- Driver screen to accept rides, and driver KYC verification
- Ride history

## Tech stack

React Native 0.88, Expo SDK 58, TypeScript, OpenStreetMap and OSRM, Node.js and Express API

## Getting started

```bash
cd app
npm install
npx expo start
```

Copy `app/.env.example` and `backend/.env.example` to `.env` in each folder.

Full setup details, architecture notes and scripts are in [docs/PROJECT_NOTES.md](docs/PROJECT_NOTES.md).

## Credits

This app started from [Aqeel201/skarduride-v2](https://github.com/Aqeel201/skarduride-v2) by Aqeel Ahmed. Thanks to the original author for publishing it under the MIT License.

## License

MIT. See [LICENSE](LICENSE). The original copyright notice is kept as the license requires.
