# 🔒 Secure Password Generator

A sleek, dark-themed web application built with HTML, CSS, and JavaScript that allows users to generate cryptographically secure, customizable passwords. The generator provides options for password length, character sets, and exclusion rules, and it estimates the **password strength** and **entropy** in real-time.



---

## ✨ Features

* **Customizable Length:** Set the password length between 4 and 256 characters.
* **Character Sets:** Include lowercase, uppercase, numbers, and symbols.
* **Exclusion Options:**
    * Exclude **similar characters** (e.g., `i, l, 1, O, 0`) to prevent confusion.
    * Exclude **ambiguous symbols** (e.g., `{}[]()/\'"\`~,;:.<>`) that can be problematic in some contexts.
    * Option to **avoid duplicate characters** in the generated password.
* **Security Metrics:** Calculates and displays the estimated **entropy** (in bits) and a general **strength rating** (Weak, Medium, Strong).
* **User-Friendly Actions:**
    * **Copy** the generated password to the clipboard with a single click.
    * **Download** the generated password as a `.txt` file for secure temporary storage.
* **Responsive Design:** Optimized layout for various screen sizes (using CSS media queries).
* **Dark Theme:** Utilizes a dark color scheme for reduced eye strain.
* **Security Focused:** Uses the browser's native `crypto.getRandomValues()` for **cryptographically secure random number generation**.

---

## 🚀 Getting Started

### Prerequisites

You only need a modern web browser to run this application.

### Installation

This project is entirely client-side and requires no build steps or server environment.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/JANS66/password-generator
    cd password-generator
    ```
2.  **Open the HTML file:**
    Open the `index.html` file in your preferred web browser.

---

## 🛠️ Project Structure

The project is composed of three primary files:

| File | Description |
| :--- | :--- |
| `index.html` | The main structure of the application, including the form for password customization and the output section. |
| `index.css` | Styles the application with a responsive, dark-themed design. |
| `index.js` | Contains the core logic for password generation, entropy calculation, strength estimation, and handling UI interactions (generate, copy, download, reset). |

---

## 🧠 Core Logic

The password generation follows these steps (implemented in `index.js`):

1.  **Parse Form:** The user's selections (length, included sets, exclusion rules) are parsed from the form into a `ruleset` object.
2.  **Generate Character Pool (`generatePool`):** Based on the selected character sets, a complete pool of allowed characters is created. Exclusion rules (similar/ambiguous characters) are applied to filter this pool.
3.  **Handle Duplicates (`avoidDuplicatesHandler`):** If the "Avoid duplicate characters" option is selected, the pool is checked to ensure it has enough unique characters for the requested password length.
4.  **Fill Password (`fillPassword`):**
    * A loop runs for the desired password length.
    * In each iteration, a **cryptographically secure random index** is generated using `crypto.getRandomValues(new Uint32Array(1))`.
    * The character at that random index in the filtered pool is appended to the password string.
5.  **Calculate Metrics:** The **Entropy** (length of password * log2) and **Strength** are calculated based on the generated password and the final character pool.
6.  **Render Output:** The generated password, strength, and entropy are displayed in the UI.

---

## 📜 License

This project is open-source and available under the **MIT License**.

---

## 🤝 Contribution

Contributions are welcome! If you have suggestions for improvements, please feel free to open an issue or submit a pull request.
