# Contact Form with JavaScript Validation

This project is a simple **Contact Form** built using **HTML, CSS, and JavaScript**.  
It includes **client-side validation** for Name, Email, and Message fields to ensure data is correctly entered before submission.

---

## 🎯 Objective
- Build a contact form with **client-side validation**.
- Validate:
  - Name is not empty.
  - Email has a valid format (using regex).
  - Message is not empty.
- Show error messages under invalid inputs.
- Show a success message on valid submission (no actual sending).

---

## 📂 Project Structure
├── index.html # HTML form structure
├── style.css # CSS styling for the form
├── script.js # JavaScript validation logic

---

## 🚀 How It Works
1. User fills in the **Name**, **Email**, and **Message** fields.
2. On clicking **Submit**:
   - Empty fields are flagged with error messages.
   - Email is validated with a regex pattern.
3. If all validations pass:
   - A success message is displayed.
   - The form is reset.

---

## 🛠️ Technologies Used
- **HTML5** – Form structure
- **CSS3** – Styling & layout
- **JavaScript** – Client-side validation
---

## 📌 Features
- ✅ Simple, clean UI
- ✅ Client-side input validation
- ✅ Error messages for incorrect inputs
- ✅ Success message on valid submission
- ✅ Responsive design ready

---

## 📜 Validation Rules
- **Name:** Must not be empty.
- **Email:** Must follow standard email format.
- **Message:** Must not be empty.

---

## 📖 How to Run
1. Clone the repository:
   ```bash
   git clone https://github.com/<yourusername>/contact-form-validation.git
2. Open index.html in a browser.
3. Test the form by entering various inputs.

**🔮 Future Improvements**

Add real email sending with EmailJS.

Implement server-side validation for extra security.

Enhance mobile responsiveness.

**INTERVIEW QUESTION:**

**1. How to validate form inputs in JavaScript?**

Access input values using document.getElementById() or query selectors.

Check for conditions (empty, length, pattern, etc.).

If invalid, show error messages and prevent submission.
Example:
if (name.trim() === "") {
    errorMessage.textContent = "Name is required.";
}
**2. What is event.preventDefault()?**

It stops the browser’s default behavior for an event.

In forms, it prevents the page from refreshing when the submit button is clicked, allowing you to validate inputs first.

**3. How to check email format with regex?**
Use a regular expression pattern like:
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
    console.log("Invalid email");
}
**4. Difference between client-side and server-side validation?**
Client-side: Runs in the browser using JavaScript before sending data to the server. Faster, improves UX, but not secure alone.

Server-side: Runs on the server after data is submitted. Slower but more secure and reliable.

**5. How to show error messages dynamically?**

Use a <small> or <span> tag under the input field.

Update its textContent in JavaScript when validation fails.
Example:
document.querySelector("#name + .error-message").textContent = "Name is required.";

**6. What is form submission?**

It’s the process of sending form data to a server or handling it in JavaScript after the user clicks submit.

**7. How to improve form accessibility?**

Use <label> elements linked with for attributes.

Provide clear instructions and error messages.

Ensure good color contrast.

Support keyboard navigation.

**8. How to handle form reset?**

Use form.reset() in JavaScript to clear all inputs.

Optionally, also clear error and success messages:
form.reset();
document.querySelectorAll(".error-message").forEach(el => el.textContent = "");

**9. What are common security issues with forms?**

SQL Injection – Inserting malicious queries.

XSS (Cross-Site Scripting) – Injecting malicious scripts.

CSRF (Cross-Site Request Forgery) – Unauthorized actions via authenticated users.

Spam Bots – Submitting fake data automatically.

**10. How does HTML5 built-in validation differ from JS validation?**

HTML5 validation: Uses attributes like required, type="email", pattern, etc. Runs automatically without JavaScript.

JS validation: Fully customizable logic, can show styled messages, and handle more complex rules.
