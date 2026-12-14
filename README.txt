FUELWISE - FUEL CONSUMPTION WEBSITE

FILES
- index.html          Home page
- calculator.html     Fuel consumption and trip cost calculator
- road-guide.html     City, normal-road and highway guide
- about.html          Formula and project information
- css/style.css       Responsive styling
- js/calculator.js    Calculator logic
- js/main.js          Home page helper

HOW TO RUN
1. Extract the ZIP file.
2. Open the extracted fuel_consumption_website folder.
3. Double-click index.html, or open it with Chrome / Edge.
4. Use the navigation menu to visit each page.
5. Open Calculator and enter distance (km), mileage (km/L), fuel type,
   fuel price (₹), and road condition.

CALCULATION
Adjusted mileage = Vehicle mileage x road-condition factor
Fuel required = Distance / Adjusted mileage
Estimated cost = Fuel required x Fuel price
Cost per km = Estimated cost / Distance

ILLUSTRATIVE ROAD FACTORS
- City / heavy traffic: 0.85 (15% lower than entered mileage)
- Normal roads: 1.00 (baseline)
- Highway: 1.10 (10% higher than entered mileage)
- Mixed journey: 0.975 (simple blended estimate)

IMPORTANT
Road factors are approximate assumptions for demonstration and comparison.
Actual mileage depends on vehicle, traffic, speed, terrain, maintenance,
tyre pressure, air-conditioning and driving style. Enter current local fuel
prices manually. The website does not fetch live fuel prices.

TECHNOLOGY
HTML5, CSS3 and Vanilla JavaScript. No frameworks or installation required.
