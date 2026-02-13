## Assumptions and/or considerations:
* At this time, no specific a11y or i18n in place
* No specific component library used, tried to keep the components with as-close as vanilla HTML as possible
* No specific responsiveness requirements; it's assumed the screen will have enough horizontal space to show the <aside> and the central slider without overlapping, and that a fully expanded weather data will not overflow vertically.
* Hardcoded metric units for simplicity
* Hardcoded getting the first reversed geocoding location for simplicity

## How to run

* Ensure npm and dependencies versions are installed and valid by running `npm i` once.
* Copy the `environment-EXAMPLE.ts` file as `environment.ts` and replace the API_KEY value for a valid OpenWeatherApi API key.
* Run the application locally via `npm start`
* Open web app on http://localhost:4200/