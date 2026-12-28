# Global ServiceHub

## 1. Project Overview

Global ServiceHub is a responsive web-based service booking platform designed to help users explore available services, view service details, and book services through a simple and user-friendly interface.

The project also includes currency conversion, language selection, voice assistant interface, and an administrative dashboard.

## 2. Features

- Responsive and user-friendly homepage.
- Service listings with category filters.
- Service booking form.
- Booking form validation.
- Booking confirmation.
- Admin dashboard with service analytics.
- Currency converter using the Frankfurter API.
- Currency conversion history.
- Language selection interface.
- Voice assistant interface.
- Custom dark wrench cursor that follows mouse movement.
- Mobile-responsive layout.

## 3. Technologies Used

- HTML5 – Website structure.
- CSS3 – Styling and responsive design.
- JavaScript – Interactive functionality.
- Browser Local Storage – Local booking and history storage.
- Frankfurter API – Currency exchange rate information.

Global-ServiceHub/
│
├── index.html
├── services.html
├── booking.html
├── admin-dashboard.html
│
├── style.css
├── script.js
├── services.js
├── booking.js
├── currency.js
├── admin.js
├── cursor.js
│
├── practice-data.csv
├── data-dictionary.csv
├── validation-template.csv
│
├── assets/
│
├── evidence/
│
└── README.md

## 5. How to Run the Project

1. Download or open the Global-ServiceHub project folder.
2. Open the folder in Visual Studio Code.
3. Open `index.html` using a web browser or VS Code Live Server.
4. Navigate through the website using the navigation links.
5. Explore services, make bookings, and test the available features.

## 6. Data and Storage

- Service information is based on the provided practice dataset.
- Booking records are stored using browser Local Storage.
- Admin dashboard displays locally stored booking information.
- Currency conversion retrieves exchange-rate information from the Frankfurter API.
- Conversion history is maintained in the browser.

## 7. SWYNEX Internship – Task 2: Implement Booking Form

### Objective
Improve the existing service booking form by displaying service details and implementing input validation with clear, actionable error messages.

### Changes Implemented
- Added service duration and price fields to the booking form.
- Loaded service details from `practice-data.csv`.
- Added validation for customer name, email address, and phone number.
- Added service-record validation for required fields and documented constraints.
- Displayed clear validation messages for invalid inputs.
- Included duration and price in booking records.
- Updated the My Bookings section to display the saved service details.

### Input Data
- `practice-data.csv` – supplied synthetic practice dataset.
- `data-dictionary.csv` – field descriptions, examples, and units.
- Original input data was preserved while changes were made in the working project copy.

### Validation and Testing

| Test ID | Test case | Expected result | Observed result |
|---|---|---|---|
| T01 | Normal booking input | Booking should be confirmed | Booking confirmed successfully |
| T02 | Missing required input | Validation error should appear | Required-field validation appeared |
| T03 | Invalid phone number | Invalid phone number should be rejected | Browser displayed a format validation message |

All three test cases passed. Screenshots are available in the `evidence` folder.

### Assumptions
- All practice records and customer details used for testing are fictional.
- Phone numbers must contain exactly 10 digits.
- Customer names must contain 2–50 letters and spaces.
- Service duration and price must be positive values.
- Price currency is not specified in the supplied dataset.

### Setup and Reproducibility
1. Open the project folder in Visual Studio Code.
2. Start the website using Live Server.
3. Open the Services page.
4. Select a service and navigate to its booking form.
5. Test normal, missing-input, and invalid-input cases.
6. Check the booking confirmation and My Bookings section.

### Limitations
- Bookings are stored in browser Local Storage.
- No production backend or database is connected.
- No real payment processing is implemented.
- The project uses synthetic practice data.

### Task 2 Conclusion
The booking form was enhanced with service information, input validation, actionable error messages, and improved booking display. The implementation was tested using three validation cases, with screenshots retained as evidence.

## 8. Limitations

- Booking information is stored locally and is not shared across different devices.
- The admin dashboard does not include authentication.
- Currency rates are reference rates and may not represent real-time transaction rates.
- The project is a frontend demonstration and does not use a production backend.
- Internet access is required for currency conversion API functionality.

## 9. Future Enhancements

- Backend integration.
- User authentication and authorization.
- Database integration.
- Online payment integration.
- Advanced service management.
- Improved multilingual support.

## 10. Conclusion

Global ServiceHub demonstrates a responsive service discovery and booking platform with interactive features such as currency conversion, booking management, language selection, and an administrative dashboard.

The project provides practical experience in frontend web development and JavaScript-based application functionality.