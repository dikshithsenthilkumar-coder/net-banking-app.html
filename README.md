# 🏦 Advanced Banking System

A comprehensive web-based banking application with authentication, loan management, bill payments, and savings goals tracking.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🌟 Features

### Authentication & Security
- ✅ **User Registration** with email validation
- ✅ **Secure Login** system
- ✅ **Password Strength Indicator**
- ✅ **Password Verification** for all transactions
- ✅ **Minimum Deposit Requirement** ($100)

### Banking Operations
- 💰 **Deposit Money** - Multiple methods (Cash, Check, Bank Transfer, Wire Transfer)
- 💵 **Withdraw Money** - Various options (ATM, Bank Counter, Bank Transfer)
- 🔄 **Transfer Funds** - Send money to other accounts by account number
- 📊 **Account Statement** - Detailed transaction history with dates

### Advanced Features
- 🏦 **Loan Management System**
  - Apply for loans with multiple duration options (6-48 months)
  - Choose repayment frequency (Monthly, Quarterly, Annually)
  - Detailed payment schedules
  - Interest rates from 5% to 18% APR
  - Make loan payments
  - Track active and paid loans
  - Loan preview calculator

- 💳 **Bill Payment System**
  - Pre-loaded utility bills
  - Due date tracking with overdue warnings
  - Pay individual or all bills at once
  - Bill categories and amounts

- 🎯 **Savings Goals**
  - Create custom savings goals
  - Progress tracking with visual indicators
  - Target dates and amounts
  - Add funds to goals

- 📈 **Credit Score System**
  - Dynamic score calculation (300-850)
  - Affected by payment history and account activity
  - Rating display (Excellent, Good, Fair, Poor)

### Dashboard
- Real-time balance updates
- Total deposits and withdrawals tracking
- Active loans counter
- Credit score display
- Transaction count
- Income tracking

## 🚀 Live Demo

[View Live Demo](#) _(Add your GitHub Pages link here)_

## 📸 Screenshots

### Login/Register Screen
![Login Screen](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Loan Management
![Loan Management](screenshots/loans.png)

## 🛠️ Installation

### Option 1: Clone the Repository
```bash
git clone https://github.com/yourusername/advanced-banking-system.git
cd advanced-banking-system
```

### Option 2: Download ZIP
1. Click the "Code" button above
2. Select "Download ZIP"
3. Extract the files

### Running the Application
Simply open `index.html` in your web browser. No server required!

## 📋 Usage

### Creating an Account
1. Click the "Register" tab
2. Fill in your details:
   - Full Name
   - Email Address
   - Username (minimum 4 characters)
   - Password (minimum 6 characters)
   - Initial Deposit (minimum $100)
3. Click "Create Account"

### Making a Deposit
1. Navigate to Dashboard
2. Click "Deposit"
3. Enter your password for verification
4. Enter amount and select method
5. Add optional description
6. Click "Deposit"

### Applying for a Loan
1. Click "Apply for Loan"
2. Enter password verification
3. Select loan amount (up to 3x your balance)
4. Choose duration (6-48 months)
5. Select repayment frequency
6. Choose loan purpose
7. Review the preview calculation
8. Click "Apply for Loan"

### Managing Loans
1. Click "My Loans"
2. View all active and paid loans
3. Click on a loan to see payment schedule
4. Make payments directly from the detail screen

### Paying Bills
1. Click "Pay Bills"
2. View all pending bills
3. Click "Pay Now" for individual bills
4. Or click "Pay All Bills" to pay everything at once

### Setting Savings Goals
1. Click "Savings Goals"
2. Click "Create New Goal"
3. Enter goal name, target amount, and duration
4. Add funds to your goal from your balance
5. Track progress with visual indicators

## 💾 Data Storage

The application uses **browser localStorage** to persist data:
- User accounts and profiles
- Transaction history
- Loan records and payment schedules
- Bills and savings goals
- All data remains in your browser

⚠️ **Note**: Data is stored locally and will be cleared if you:
- Clear browser data
- Use incognito/private mode
- Switch browsers or devices

## 🔒 Security Features

- Password verification required for all transactions
- Insufficient funds checking
- Account validation for transfers
- Credential verification before money movement
- Input validation on all forms
- Secure password strength checker

## 🎨 Customization

### Colors
Edit `styles.css` to change the color scheme:
```css
/* Primary gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Initial Bills
Modify the `generateDefaultBills()` function in `script.js` to change default bills.

### Loan Interest Rates
Update the loan rates in the `showTransactionScreen('loan')` section of `script.js`.

## 📱 Responsive Design

The application is fully responsive and works on:
- 💻 Desktop computers
- 📱 Mobile phones
- 📱 Tablets
- All modern browsers (Chrome, Firefox, Safari, Edge)

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/improvement`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add new feature'`)
5. Push to the branch (`git push origin feature/improvement`)
6. Create a Pull Request

### Ideas for Contributions
- Add sound effects
- Implement data export (CSV/PDF)
- Add more payment methods
- Create account types (Checking, Savings, Investment)
- Add interest calculation for savings accounts
- Implement recurring payments
- Add budget tracking
- Create spending analytics
- Multi-currency support

## 📝 To-Do List

- [ ] Backend integration with database
- [ ] User profile image upload
- [ ] Email notifications
- [ ] Two-factor authentication
- [ ] Dark mode toggle
- [ ] Transaction search and filtering
- [ ] Export statements to PDF
- [ ] Recurring bill payments
- [ ] Investment portfolio tracking
- [ ] Cryptocurrency integration

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👏 Acknowledgments

- Icons: Unicode emoji characters
- Design inspiration: Modern banking apps
- Color scheme: Gradient UI design trends

## 📧 Contact

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

## 📊 Project Statistics

- **Lines of Code**: ~1500+
- **Features**: 15+ major features
- **Files**: 4 main files (HTML, CSS, JS, README)
- **Responsive**: 100%
- **Dependencies**: 0 (Vanilla JS)

## 🔗 Related Projects

- [Simple Banking Page](https://github.com/yourusername/simple-banking) - Basic banking interface
- [Budget Tracker](https://github.com/yourusername/budget-tracker) - Personal finance management

---

Made with ❤️ by [Your Name](https://github.com/yourusername)
