
        // Banking System State
        let users = JSON.parse(localStorage.getItem('bankingUsers')) || {};
        let currentUser = null;

        // Initialize user structure
        function initializeUserStructure(user) {
            if (!user.loans) user.loans = [];
            if (!user.bills) user.bills = generateDefaultBills();
            if (!user.savingsGoals) user.savingsGoals = [];
            if (!user.creditScore) user.creditScore = 850;
            if (!user.totalDeposits) user.totalDeposits = 0;
            if (!user.totalWithdrawals) user.totalWithdrawals = 0;
            return user;
        }

        // Generate default bills
        function generateDefaultBills() {
            const today = new Date();
            return [
                { id: 1, name: 'Electricity', amount: 85.50, dueDate: new Date(today.getFullYear(), today.getMonth(), 15), paid: false, category: 'Utility' },
                { id: 2, name: 'Water', amount: 45.00, dueDate: new Date(today.getFullYear(), today.getMonth(), 20), paid: false, category: 'Utility' },
                { id: 3, name: 'Internet', amount: 59.99, dueDate: new Date(today.getFullYear(), today.getMonth(), 10), paid: false, category: 'Utility' },
                { id: 4, name: 'Phone', amount: 35.00, dueDate: new Date(today.getFullYear(), today.getMonth(), 25), paid: false, category: 'Utility' },
                { id: 5, name: 'Insurance', amount: 150.00, dueDate: new Date(today.getFullYear(), today.getMonth(), 5), paid: false, category: 'Insurance' }
            ];
        }

        // Calculate credit score
        function calculateCreditScore(user) {
            let score = 850;
            
            // Deduct for active loans
            const activeLoans = user.loans.filter(l => l.status === 'active').length;
            score -= activeLoans * 10;
            
            // Deduct for overdue payments
            const overduePayments = user.loans.reduce((count, loan) => {
                return count + loan.payments.filter(p => p.status === 'overdue').length;
            }, 0);
            score -= overduePayments * 20;
            
            // Bonus for paid loans
            const paidLoans = user.loans.filter(l => l.status === 'paid').length;
            score += paidLoans * 5;
            
            // Bonus for high balance
            if (user.balance > 10000) score += 20;
            else if (user.balance > 5000) score += 10;
            
            return Math.max(300, Math.min(850, score));
        }

        // Initialize
        function init() {
            const savedUser = localStorage.getItem('currentUser');
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                showDashboard();
            }
        }

        // Switch Auth Tab
        function switchAuthTab(tab) {
            document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            if (tab === 'login') {
                document.getElementById('loginForm').style.display = 'block';
                document.getElementById('registerForm').style.display = 'none';
            } else {
                document.getElementById('loginForm').style.display = 'none';
                document.getElementById('registerForm').style.display = 'block';
            }
            clearMessage('authMessage');
        }

        // Password Strength Checker
        function checkPasswordStrength(password) {
            const bar = document.getElementById('strengthBar');
            let strength = 0;
            
            if (password.length >= 6) strength++;
            if (password.length >= 10) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            bar.className = 'password-strength-bar';
            if (strength <= 2) {
                bar.classList.add('strength-weak');
            } else if (strength <= 4) {
                bar.classList.add('strength-medium');
            } else {
                bar.classList.add('strength-strong');
            }
        }

        // Generate Account Number
        function generateAccountNumber() {
            return 'ACC' + Math.floor(100000000 + Math.random() * 900000000);
        }

        // Handle Register
        function handleRegister(event) {
            event.preventDefault();
            
            const fullName = document.getElementById('registerFullName').value;
            const email = document.getElementById('registerEmail').value;
            const username = document.getElementById('registerUsername').value;
            const password = document.getElementById('registerPassword').value;
            const initialDeposit = parseFloat(document.getElementById('registerInitialDeposit').value);
            
            if (users[username]) {
                showMessage('authMessage', 'Username already exists!', 'error');
                return;
            }
            
            if (initialDeposit < 100) {
                showMessage('authMessage', 'Minimum initial deposit is $100', 'error');
                return;
            }
            
            const accountNumber = generateAccountNumber();
            
            users[username] = {
                fullName,
                email,
                username,
                password, // In production, this should be hashed!
                accountNumber,
                balance: initialDeposit,
                createdAt: new Date().toISOString(),
                transactions: [{
                    type: 'Initial Deposit',
                    amount: initialDeposit,
                    date: new Date().toISOString(),
                    description: 'Account opening deposit'
                }],
                totalDeposits: initialDeposit,
                totalWithdrawals: 0,
                loans: [],
                bills: generateDefaultBills(),
                savingsGoals: [],
                creditScore: 850
            };
            
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('authMessage', `Account created successfully! Your account number is ${accountNumber}`, 'success');
            event.target.reset();
            document.getElementById('strengthBar').className = 'password-strength-bar';
            
            setTimeout(() => {
                switchAuthTab('login');
            }, 3000);
        }

        // Handle Login
        function handleLogin(event) {
            event.preventDefault();
            
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            
            if (!users[username]) {
                showMessage('authMessage', 'Invalid username or password', 'error');
                return;
            }
            
            if (users[username].password !== password) {
                showMessage('authMessage', 'Invalid username or password', 'error');
                return;
            }
            
            currentUser = users[username];
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            showMessage('authMessage', 'Login successful!', 'success');
            setTimeout(() => {
                showDashboard();
            }, 1000);
        }

        // Show Dashboard
        function showDashboard() {
            document.getElementById('authScreen').classList.remove('active');
            document.getElementById('dashboardScreen').classList.add('active');
            document.getElementById('headerSubtitle').textContent = `Welcome back, ${currentUser.fullName}`;
            
            updateDashboard();
        }

        // Update Dashboard
        function updateDashboard() {
            // Refresh current user data from storage
            users = JSON.parse(localStorage.getItem('bankingUsers')) || {};
            currentUser = initializeUserStructure(users[currentUser.username]);
            
            // Update credit score
            currentUser.creditScore = calculateCreditScore(currentUser);
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            document.getElementById('userName').textContent = currentUser.fullName;
            document.getElementById('userEmail').textContent = currentUser.email;
            document.getElementById('balanceDisplay').textContent = '$' + currentUser.balance.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('accountNumberDisplay').textContent = currentUser.accountNumber;
            document.getElementById('totalDeposits').textContent = '$' + currentUser.totalDeposits.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('totalWithdrawals').textContent = '$' + currentUser.totalWithdrawals.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('transactionCount').textContent = currentUser.transactions.length;
            
            // Update loan count
            const activeLoans = currentUser.loans.filter(l => l.status === 'active').length;
            document.getElementById('activeLoanCount').textContent = activeLoans;
            
            // Update credit score
            document.getElementById('creditScore').textContent = currentUser.creditScore;
            const scoreElement = document.querySelector('#creditScore').nextElementSibling;
            if (currentUser.creditScore >= 750) scoreElement.textContent = 'Excellent';
            else if (currentUser.creditScore >= 650) scoreElement.textContent = 'Good';
            else if (currentUser.creditScore >= 550) scoreElement.textContent = 'Fair';
            else scoreElement.textContent = 'Poor';
        }

        // Show Transaction Screen
        function showTransactionScreen(type) {
            document.getElementById('dashboardScreen').classList.remove('active');
            document.getElementById('transactionScreen').classList.add('active');
            
            const content = document.getElementById('transactionContent');
            const title = document.getElementById('transactionTitle');
            
            switch(type) {
                case 'deposit':
                    title.textContent = 'ðŸ’° Deposit Money';
                    content.innerHTML = `
                        <form onsubmit="handleDeposit(event)">
                            <div class="form-group">
                                <label>Verify Password</label>
                                <input type="password" id="depositPassword" required>
                            </div>
                            <div class="form-group">
                                <label>Amount ($)</label>
                                <input type="number" id="depositAmount" min="1" step="0.01" required>
                            </div>
                            <div class="form-group">
                                <label>Method</label>
                                <select id="depositMethod" required>
                                    <option value="">Select method</option>
                                    <option value="Cash">Cash</option>
                                    <option value="Check">Check</option>
                                    <option value="Bank Transfer">Bank Transfer</option>
                                    <option value="Wire Transfer">Wire Transfer</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Description (Optional)</label>
                                <input type="text" id="depositDescription" placeholder="e.g., Salary, Gift">
                            </div>
                            <button type="submit" class="btn">Deposit</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Cancel</button>
                        </form>
                    `;
                    break;
                    
                case 'withdraw':
                    title.textContent = 'ðŸ’µ Withdraw Money';
                    content.innerHTML = `
                        <div class="account-number-display">Available: $${currentUser.balance.toFixed(2)}</div>
                        <form onsubmit="handleWithdraw(event)">
                            <div class="form-group">
                                <label>Verify Password</label>
                                <input type="password" id="withdrawPassword" required>
                            </div>
                            <div class="form-group">
                                <label>Amount ($)</label>
                                <input type="number" id="withdrawAmount" min="1" step="0.01" max="${currentUser.balance}" required>
                            </div>
                            <div class="form-group">
                                <label>Method</label>
                                <select id="withdrawMethod" required>
                                    <option value="">Select method</option>
                                    <option value="ATM">ATM</option>
                                    <option value="Bank Counter">Bank Counter</option>
                                    <option value="Bank Transfer">Bank Transfer</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Reason (Optional)</label>
                                <input type="text" id="withdrawDescription" placeholder="e.g., Bills, Shopping">
                            </div>
                            <button type="submit" class="btn">Withdraw</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Cancel</button>
                        </form>
                    `;
                    break;
                    
                case 'transfer':
                    title.textContent = 'ðŸ”„ Transfer Money';
                    content.innerHTML = `
                        <div class="account-number-display">Available: $${currentUser.balance.toFixed(2)}</div>
                        <form onsubmit="handleTransfer(event)">
                            <div class="form-group">
                                <label>Verify Password</label>
                                <input type="password" id="transferPassword" required>
                            </div>
                            <div class="form-group">
                                <label>Recipient Account Number</label>
                                <input type="text" id="transferAccount" placeholder="Enter account number" required>
                            </div>
                            <div class="form-group">
                                <label>Amount ($)</label>
                                <input type="number" id="transferAmount" min="1" step="0.01" max="${currentUser.balance}" required>
                            </div>
                            <div class="form-group">
                                <label>Description</label>
                                <input type="text" id="transferDescription" placeholder="e.g., Payment, Gift" required>
                            </div>
                            <button type="submit" class="btn">Transfer</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Cancel</button>
                        </form>
                    `;
                    break;
                    
                case 'statement':
                    title.textContent = 'ðŸ“Š Account Statement';
                    const transactions = [...currentUser.transactions].reverse();
                    content.innerHTML = `
                        <ul class="transaction-list">
                            ${transactions.map(trans => {
                                const isPositive = trans.amount > 0;
                                const date = new Date(trans.date);
                                return `
                                    <li class="transaction-item">
                                        <div class="transaction-info">
                                            <div class="transaction-type">${trans.type}</div>
                                            <div class="transaction-date">${date.toLocaleDateString()} ${date.toLocaleTimeString()}</div>
                                            ${trans.description ? `<div class="transaction-date">${trans.description}</div>` : ''}
                                        </div>
                                        <div class="transaction-amount ${isPositive ? 'positive' : 'negative'}">
                                            ${isPositive ? '+' : ''}$${Math.abs(trans.amount).toFixed(2)}
                                        </div>
                                    </li>
                                `;
                            }).join('')}
                        </ul>
                        <button type="button" class="btn btn-secondary" onclick="backToDashboard()" style="margin-top: 20px;">Back to Dashboard</button>
                    `;
                    break;
                    
                case 'profile':
                    title.textContent = 'ðŸ‘¤ Account Profile';
                    content.innerHTML = `
                        <div style="background: white; padding: 20px; border-radius: 8px;">
                            <h3 style="margin-bottom: 20px;">Account Information</h3>
                            <div class="form-group">
                                <label>Full Name</label>
                                <input type="text" value="${currentUser.fullName}" disabled>
                            </div>
                            <div class="form-group">
                                <label>Email</label>
                                <input type="email" value="${currentUser.email}" disabled>
                            </div>
                            <div class="form-group">
                                <label>Username</label>
                                <input type="text" value="${currentUser.username}" disabled>
                            </div>
                            <div class="form-group">
                                <label>Account Number</label>
                                <div class="account-number-display">${currentUser.accountNumber}</div>
                            </div>
                            <div class="form-group">
                                <label>Account Created</label>
                                <input type="text" value="${new Date(currentUser.createdAt).toLocaleString()}" disabled>
                            </div>
                            <button type="button" class="btn btn-danger" onclick="deleteAccount()">Delete Account</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Back</button>
                        </div>
                    `;
                    break;
                    
                case 'loan':
                    title.textContent = 'ðŸ¦ Apply for Loan';
                    const eligibleAmount = currentUser.balance * 3;
                    const hasActiveLoans = currentUser.loans.filter(l => l.status === 'active').length;
                    
                    content.innerHTML = `
                        ${hasActiveLoans >= 3 ? '<div class="alert-box alert-warning">You have reached the maximum number of active loans (3). Please pay off existing loans before applying for new ones.</div>' : ''}
                        <div class="alert-box alert-info">
                            Based on your account balance ($${currentUser.balance.toFixed(2)}) and credit score (${currentUser.creditScore}), 
                            you're eligible for loans up to $${eligibleAmount.toFixed(2)}
                        </div>
                        <form onsubmit="handleLoan(event)" ${hasActiveLoans >= 3 ? 'style="opacity: 0.5; pointer-events: none;"' : ''}>
                            <div class="form-group">
                                <label>Verify Password</label>
                                <input type="password" id="loanPassword" required>
                            </div>
                            <div class="form-group">
                                <label>Loan Amount ($)</label>
                                <input type="number" id="loanAmount" min="100" max="${eligibleAmount}" step="0.01" required>
                                <small>Maximum: $${eligibleAmount.toFixed(2)}</small>
                            </div>
                            <div class="form-group">
                                <label>Loan Duration & Interest Rate</label>
                                <select id="loanDuration" required onchange="calculateLoanPreview()">
                                    <option value="">Select duration</option>
                                    <option value="6-5">6 Months (5% APR)</option>
                                    <option value="12-8">12 Months (8% APR)</option>
                                    <option value="24-12">24 Months (12% APR)</option>
                                    <option value="36-15">36 Months (15% APR)</option>
                                    <option value="48-18">48 Months (18% APR)</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Repayment Frequency</label>
                                <select id="repaymentFrequency" required onchange="calculateLoanPreview()">
                                    <option value="">Select frequency</option>
                                    <option value="monthly">Monthly</option>
                                    <option value="quarterly">Quarterly</option>
                                    <option value="annually">Annually</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Purpose</label>
                                <select id="loanPurpose" required>
                                    <option value="">Select purpose</option>
                                    <option value="Personal">Personal Use</option>
                                    <option value="Business">Business</option>
                                    <option value="Education">Education</option>
                                    <option value="Home">Home Improvement</option>
                                    <option value="Medical">Medical</option>
                                    <option value="Vehicle">Vehicle Purchase</option>
                                    <option value="Debt">Debt Consolidation</option>
                                </select>
                            </div>
                            <div id="loanPreview" style="display: none; margin: 20px 0; padding: 20px; background: white; border-radius: 8px;">
                                <h4 style="margin-bottom: 15px;">Loan Preview</h4>
                                <div class="stats-grid">
                                    <div class="stat-card">
                                        <div class="stat-label">Loan Amount</div>
                                        <div class="stat-value" id="previewAmount">$0</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Total Interest</div>
                                        <div class="stat-value" id="previewInterest" style="color: #dc3545;">$0</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Total Repayment</div>
                                        <div class="stat-value" id="previewTotal" style="color: #667eea;">$0</div>
                                    </div>
                                    <div class="stat-card">
                                        <div class="stat-label">Payment Amount</div>
                                        <div class="stat-value" id="previewPayment" style="color: #28a745;">$0</div>
                                    </div>
                                </div>
                            </div>
                            <button type="submit" class="btn" ${hasActiveLoans >= 3 ? 'disabled' : ''}>Apply for Loan</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Cancel</button>
                        </form>
                    `;
                    break;
                    
                case 'loanMenu':
                    title.textContent = 'ðŸ“‹ My Loans';
                    const loans = currentUser.loans || [];
                    
                    if (loans.length === 0) {
                        content.innerHTML = `
                            <div class="alert-box alert-info">
                                You don't have any loans yet. Apply for a loan to get started!
                            </div>
                            <button class="btn" onclick="showTransactionScreen('loan')">Apply for Loan</button>
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Back to Dashboard</button>
                        `;
                    } else {
                        const activeLoans = loans.filter(l => l.status === 'active');
                        const paidLoans = loans.filter(l => l.status === 'paid');
                        const totalOwed = activeLoans.reduce((sum, l) => sum + l.remainingAmount, 0);
                        
                        content.innerHTML = `
                            <div class="stats-grid">
                                <div class="stat-card">
                                    <div class="stat-label">Active Loans</div>
                                    <div class="stat-value">${activeLoans.length}</div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-label">Total Owed</div>
                                    <div class="stat-value" style="color: #dc3545;">$${totalOwed.toFixed(2)}</div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-label">Paid Loans</div>
                                    <div class="stat-value" style="color: #28a745;">${paidLoans.length}</div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-label">Credit Score</div>
                                    <div class="stat-value" style="color: #6610f2;">${currentUser.creditScore}</div>
                                </div>
                            </div>
                            
                            <div style="margin-top: 30px;">
                                ${loans.map(loan => `
                                    <div class="loan-card">
                                        <div class="loan-header">
                                            <div>
                                                <h3 style="margin-bottom: 5px;">${loan.purpose} Loan</h3>
                                                <p style="color: #6c757d; font-size: 0.9em;">Loan ID: ${loan.id}</p>
                                            </div>
                                            <span class="loan-status status-${loan.status}">${loan.status.toUpperCase()}</span>
                                        </div>
                                        
                                        <div class="loan-details">
                                            <div class="loan-detail-item">
                                                <div class="loan-detail-label">Principal</div>
                                                <div class="loan-detail-value">$${loan.principal.toFixed(2)}</div>
                                            </div>
                                            <div class="loan-detail-item">
                                                <div class="loan-detail-label">Interest</div>
                                                <div class="loan-detail-value" style="color: #dc3545;">$${loan.totalInterest.toFixed(2)}</div>
                                            </div>
                                            <div class="loan-detail-item">
                                                <div class="loan-detail-label">Total Amount</div>
                                                <div class="loan-detail-value">$${loan.totalAmount.toFixed(2)}</div>
                                            </div>
                                            <div class="loan-detail-item">
                                                <div class="loan-detail-label">Remaining</div>
                                                <div class="loan-detail-value" style="color: ${loan.status === 'paid' ? '#28a745' : '#667eea'};">
                                                    $${loan.remainingAmount.toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div style="margin: 15px 0;">
                                            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                                                <span style="font-size: 0.9em; color: #6c757d;">Payment Progress</span>
                                                <span style="font-size: 0.9em; font-weight: 600;">${((loan.paidAmount / loan.totalAmount) * 100).toFixed(1)}%</span>
                                            </div>
                                            <div class="progress-bar">
                                                <div class="progress-fill" style="width: ${(loan.paidAmount / loan.totalAmount) * 100}%">
                                                    ${loan.paidPayments}/${loan.totalPayments}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 0.9em; color: #6c757d; margin-top: 10px;">
                                            <div>ðŸ“… Duration: ${loan.duration} months</div>
                                            <div>ðŸ’° ${loan.frequency} Payment: $${loan.paymentAmount.toFixed(2)}</div>
                                            <div>ðŸ“Š APR: ${loan.interestRate}%</div>
                                            <div>ðŸ“† Started: ${new Date(loan.startDate).toLocaleDateString()}</div>
                                        </div>
                                        
                                        ${loan.status === 'active' ? `
                                            <button class="btn" style="margin-top: 15px;" onclick="viewLoanDetails('${loan.id}')">
                                                View Payment Schedule & Make Payment
                                            </button>
                                        ` : ''}
                                    </div>
                                `).join('')}
                            </div>
                            
                            <button type="button" class="btn btn-secondary" onclick="backToDashboard()" style="margin-top: 20px;">Back to Dashboard</button>
                        `;
                    }
                    break;
                    
                case 'payBills':
                    title.textContent = 'ðŸ’³ Pay Bills';
                    const bills = currentUser.bills.filter(b => !b.paid);
                    const totalBills = bills.reduce((sum, b) => sum + b.amount, 0);
                    
                    content.innerHTML = `
                        <div class="alert-box alert-info">
                            You have ${bills.length} pending bill(s) totaling $${totalBills.toFixed(2)}
                        </div>
                        
                        ${bills.length === 0 ? '<p style="text-align: center; padding: 40px; color: #6c757d;">All bills are paid! ðŸŽ‰</p>' : ''}
                        
                        ${bills.map(bill => {
                            const dueDate = new Date(bill.dueDate);
                            const isOverdue = dueDate < new Date();
                            
                            return `
                                <div class="bill-item" style="${isOverdue ? 'border-left: 4px solid #dc3545;' : ''}">
                                    <div class="bill-info">
                                        <div class="bill-name">${bill.name} ${isOverdue ? 'âš ï¸' : ''}</div>
                                        <div class="bill-due">
                                            Due: ${dueDate.toLocaleDateString()} 
                                            ${isOverdue ? '(Overdue)' : ''}
                                            â€¢ Category: ${bill.category}
                                        </div>
                                    </div>
                                    <div class="bill-amount">$${bill.amount.toFixed(2)}</div>
                                    <button class="pay-bill-btn" onclick="payBill(${bill.id})">Pay Now</button>
                                </div>
                            `;
                        }).join('')}
                        
                        ${bills.length > 1 ? `
                            <button class="btn" style="margin-top: 20px;" onclick="payAllBills()">Pay All Bills ($${totalBills.toFixed(2)})</button>
                        ` : ''}
                        <button type="button" class="btn btn-secondary" style="margin-top: 10px;" onclick="backToDashboard()">Back to Dashboard</button>
                    `;
                    break;
                    
                case 'savings':
                    title.textContent = 'ðŸŽ¯ Savings Goals';
                    const goals = currentUser.savingsGoals || [];
                    
                    content.innerHTML = `
                        <button class="btn" onclick="createSavingsGoal()" style="margin-bottom: 20px;">Create New Goal</button>
                        
                        ${goals.length === 0 ? '<div class="alert-box alert-info">No savings goals yet. Create one to start tracking your savings!</div>' : ''}
                        
                        ${goals.map(goal => {
                            const progress = (goal.current / goal.target) * 100;
                            const remaining = goal.target - goal.current;
                            
                            return `
                                <div class="savings-goal-card">
                                    <div class="goal-header">
                                        <div class="goal-name">${goal.name}</div>
                                        <div class="goal-amount">$${goal.current.toFixed(2)} / $${goal.target.toFixed(2)}</div>
                                    </div>
                                    
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${Math.min(progress, 100)}%">
                                            ${progress.toFixed(1)}%
                                        </div>
                                    </div>
                                    
                                    <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 0.9em; color: #6c757d;">
                                        <span>Remaining: $${remaining.toFixed(2)}</span>
                                        <span>Target Date: ${new Date(goal.targetDate).toLocaleDateString()}</span>
                                    </div>
                                    
                                    ${progress < 100 ? `
                                        <div style="display: flex; gap: 10px; margin-top: 15px;">
                                            <input type="number" id="addAmount_${goal.id}" placeholder="Amount" min="1" step="0.01" 
                                                   style="flex: 1; padding: 10px; border: 2px solid #e9ecef; border-radius: 8px;">
                                            <button class="btn" style="width: auto; padding: 10px 20px;" onclick="addToSavings('${goal.id}')">Add Funds</button>
                                        </div>
                                    ` : '<div class="alert-box alert-success" style="margin-top: 15px;">Goal Achieved! ðŸŽ‰</div>'}
                                </div>
                            `;
                        }).join('')}
                        
                        <button type="button" class="btn btn-secondary" onclick="backToDashboard()">Back to Dashboard</button>
                    `;
                    break;
            }
        }

        // Handle Deposit
        function handleDeposit(event) {
            event.preventDefault();
            
            const password = document.getElementById('depositPassword').value;
            if (password !== currentUser.password) {
                showMessage('transactionMessage', 'Incorrect password!', 'error');
                return;
            }
            
            const amount = parseFloat(document.getElementById('depositAmount').value);
            const method = document.getElementById('depositMethod').value;
            const description = document.getElementById('depositDescription').value;
            
            currentUser.balance += amount;
            currentUser.totalDeposits += amount;
            currentUser.transactions.push({
                type: 'Deposit',
                amount: amount,
                date: new Date().toISOString(),
                method: method,
                description: description || 'Deposit via ' + method
            });
            
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('transactionMessage', `Successfully deposited $${amount.toFixed(2)}!`, 'success');
            event.target.reset();
            updateDashboard();
        }

        // Handle Withdraw
        function handleWithdraw(event) {
            event.preventDefault();
            
            const password = document.getElementById('withdrawPassword').value;
            if (password !== currentUser.password) {
                showMessage('transactionMessage', 'Incorrect password!', 'error');
                return;
            }
            
            const amount = parseFloat(document.getElementById('withdrawAmount').value);
            
            if (amount > currentUser.balance) {
                showMessage('transactionMessage', 'Insufficient funds!', 'error');
                return;
            }
            
            const method = document.getElementById('withdrawMethod').value;
            const description = document.getElementById('withdrawDescription').value;
            
            currentUser.balance -= amount;
            currentUser.totalWithdrawals += amount;
            currentUser.transactions.push({
                type: 'Withdrawal',
                amount: -amount,
                date: new Date().toISOString(),
                method: method,
                description: description || 'Withdrawal via ' + method
            });
            
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('transactionMessage', `Successfully withdrew $${amount.toFixed(2)}!`, 'success');
            event.target.reset();
            updateDashboard();
        }

        // Handle Transfer
        function handleTransfer(event) {
            event.preventDefault();
            
            const password = document.getElementById('transferPassword').value;
            if (password !== currentUser.password) {
                showMessage('transactionMessage', 'Incorrect password!', 'error');
                return;
            }
            
            const amount = parseFloat(document.getElementById('transferAmount').value);
            const recipientAccount = document.getElementById('transferAccount').value;
            const description = document.getElementById('transferDescription').value;
            
            if (amount > currentUser.balance) {
                showMessage('transactionMessage', 'Insufficient funds!', 'error');
                return;
            }
            
            // Find recipient
            let recipient = null;
            for (let username in users) {
                if (users[username].accountNumber === recipientAccount) {
                    recipient = users[username];
                    break;
                }
            }
            
            if (!recipient) {
                showMessage('transactionMessage', 'Recipient account not found!', 'error');
                return;
            }
            
            if (recipient.accountNumber === currentUser.accountNumber) {
                showMessage('transactionMessage', 'Cannot transfer to your own account!', 'error');
                return;
            }
            
            // Process transfer
            currentUser.balance -= amount;
            currentUser.totalWithdrawals += amount;
            currentUser.transactions.push({
                type: 'Transfer Sent',
                amount: -amount,
                date: new Date().toISOString(),
                description: `Transfer to ${recipientAccount}: ${description}`
            });
            
            recipient.balance += amount;
            recipient.totalDeposits += amount;
            recipient.transactions.push({
                type: 'Transfer Received',
                amount: amount,
                date: new Date().toISOString(),
                description: `Transfer from ${currentUser.accountNumber}: ${description}`
            });
            
            users[currentUser.username] = currentUser;
            users[recipient.username] = recipient;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('transactionMessage', `Successfully transferred $${amount.toFixed(2)} to ${recipientAccount}!`, 'success');
            event.target.reset();
            updateDashboard();
        }

        // Calculate Loan Preview
        function calculateLoanPreview() {
            const amount = parseFloat(document.getElementById('loanAmount').value);
            const durationSelect = document.getElementById('loanDuration').value;
            const frequency = document.getElementById('repaymentFrequency').value;
            
            if (!amount || !durationSelect || !frequency) return;
            
            const [duration, rate] = durationSelect.split('-').map(Number);
            const interest = amount * (rate / 100);
            const total = amount + interest;
            
            let paymentsPerYear;
            switch(frequency) {
                case 'monthly': paymentsPerYear = 12; break;
                case 'quarterly': paymentsPerYear = 4; break;
                case 'annually': paymentsPerYear = 1; break;
            }
            
            const totalPayments = Math.ceil((duration / 12) * paymentsPerYear);
            const paymentAmount = total / totalPayments;
            
            document.getElementById('loanPreview').style.display = 'block';
            document.getElementById('previewAmount').textContent = '$' + amount.toFixed(2);
            document.getElementById('previewInterest').textContent = '$' + interest.toFixed(2);
            document.getElementById('previewTotal').textContent = '$' + total.toFixed(2);
            document.getElementById('previewPayment').textContent = '$' + paymentAmount.toFixed(2);
        }

        // Handle Loan
        function handleLoan(event) {
            event.preventDefault();
            
            const password = document.getElementById('loanPassword').value;
            if (password !== currentUser.password) {
                showMessage('transactionMessage', 'Incorrect password!', 'error');
                return;
            }
            
            const amount = parseFloat(document.getElementById('loanAmount').value);
            const durationSelect = document.getElementById('loanDuration').value;
            const frequency = document.getElementById('repaymentFrequency').value;
            const purpose = document.getElementById('loanPurpose').value;
            
            const [duration, rate] = durationSelect.split('-').map(Number);
            
            const eligibleAmount = currentUser.balance * 3;
            if (amount > eligibleAmount) {
                showMessage('transactionMessage', 'Loan amount exceeds eligible limit!', 'error');
                return;
            }
            
            const activeLoans = currentUser.loans.filter(l => l.status === 'active').length;
            if (activeLoans >= 3) {
                showMessage('transactionMessage', 'Maximum active loans reached!', 'error');
                return;
            }
            
            const totalInterest = amount * (rate / 100);
            const totalAmount = amount + totalInterest;
            
            let paymentsPerYear;
            switch(frequency) {
                case 'monthly': paymentsPerYear = 12; break;
                case 'quarterly': paymentsPerYear = 4; break;
                case 'annually': paymentsPerYear = 1; break;
            }
            
            const totalPayments = Math.ceil((duration / 12) * paymentsPerYear);
            const paymentAmount = totalAmount / totalPayments;
            
            // Generate payment schedule
            const payments = [];
            const startDate = new Date();
            let monthsIncrement;
            switch(frequency) {
                case 'monthly': monthsIncrement = 1; break;
                case 'quarterly': monthsIncrement = 3; break;
                case 'annually': monthsIncrement = 12; break;
            }
            
            for (let i = 0; i < totalPayments; i++) {
                const dueDate = new Date(startDate);
                dueDate.setMonth(dueDate.getMonth() + (monthsIncrement * (i + 1)));
                payments.push({
                    paymentNumber: i + 1,
                    amount: paymentAmount,
                    dueDate: dueDate.toISOString(),
                    status: 'pending'
                });
            }
            
            const loan = {
                id: 'LOAN' + Date.now(),
                principal: amount,
                totalInterest: totalInterest,
                totalAmount: totalAmount,
                remainingAmount: totalAmount,
                paidAmount: 0,
                interestRate: rate,
                duration: duration,
                frequency: frequency.charAt(0).toUpperCase() + frequency.slice(1),
                purpose: purpose,
                startDate: new Date().toISOString(),
                status: 'active',
                payments: payments,
                totalPayments: totalPayments,
                paidPayments: 0,
                paymentAmount: paymentAmount
            };
            
            currentUser.loans.push(loan);
            currentUser.balance += amount;
            currentUser.totalDeposits += amount;
            currentUser.transactions.push({
                type: 'Loan Disbursed',
                amount: amount,
                date: new Date().toISOString(),
                description: `${purpose} loan for ${duration} months. Total repayment: $${totalAmount.toFixed(2)} (Interest: $${totalInterest.toFixed(2)} at ${rate}% APR). ${frequency} payment: $${paymentAmount.toFixed(2)}`
            });
            
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('transactionMessage', 
                `Loan approved! $${amount.toFixed(2)} has been credited. ${totalPayments} ${frequency} payments of $${paymentAmount.toFixed(2)} each.`, 
                'success'
            );
            event.target.reset();
            updateDashboard();
        }

        // View Loan Details
        function viewLoanDetails(loanId) {
            const loan = currentUser.loans.find(l => l.id === loanId);
            if (!loan) return;
            
            const title = document.getElementById('transactionTitle');
            const content = document.getElementById('transactionContent');
            
            title.textContent = `ðŸ“‹ Loan Payment Schedule`;
            
            // Update payment statuses
            const today = new Date();
            loan.payments.forEach(payment => {
                if (payment.status === 'pending' && new Date(payment.dueDate) < today) {
                    payment.status = 'overdue';
                }
            });
            
            const nextPayment = loan.payments.find(p => p.status === 'pending' || p.status === 'overdue');
            
            content.innerHTML = `
                <div class="loan-card">
                    <h3>${loan.purpose} Loan - ${loan.id}</h3>
                    
                    <div class="loan-details" style="margin: 20px 0;">
                        <div class="loan-detail-item">
                            <div class="loan-detail-label">Total Amount</div>
                            <div class="loan-detail-value">$${loan.totalAmount.toFixed(2)}</div>
                        </div>
                        <div class="loan-detail-item">
                            <div class="loan-detail-label">Paid</div>
                            <div class="loan-detail-value" style="color: #28a745;">$${loan.paidAmount.toFixed(2)}</div>
                        </div>
                        <div class="loan-detail-item">
                            <div class="loan-detail-label">Remaining</div>
                            <div class="loan-detail-value" style="color: #dc3545;">$${loan.remainingAmount.toFixed(2)}</div>
                        </div>
                        <div class="loan-detail-item">
                            <div class="loan-detail-label">Progress</div>
                            <div class="loan-detail-value">${loan.paidPayments}/${loan.totalPayments}</div>
                        </div>
                    </div>
                    
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(loan.paidAmount / loan.totalAmount) * 100}%">
                            ${((loan.paidAmount / loan.totalAmount) * 100).toFixed(1)}%
                        </div>
                    </div>
                </div>
                
                ${nextPayment ? `
                    <div class="alert-box ${nextPayment.status === 'overdue' ? 'alert-warning' : 'alert-info'}" style="margin: 20px 0;">
                        <strong>Next Payment:</strong> $${nextPayment.amount.toFixed(2)} due on ${new Date(nextPayment.dueDate).toLocaleDateString()}
                        ${nextPayment.status === 'overdue' ? ' - OVERDUE! Late fees may apply.' : ''}
                    </div>
                    
                    <form onsubmit="makePayment(event, '${loanId}', ${nextPayment.paymentNumber})">
                        <div class="form-group">
                            <label>Verify Password</label>
                            <input type="password" id="paymentPassword" required>
                        </div>
                        <div class="form-group">
                            <label>Payment Amount</label>
                            <input type="number" id="paymentAmount" value="${nextPayment.amount.toFixed(2)}" 
                                   min="${nextPayment.amount}" max="${loan.remainingAmount}" step="0.01" required>
                            <small>Minimum: $${nextPayment.amount.toFixed(2)} (You can pay more)</small>
                        </div>
                        <button type="submit" class="btn">Make Payment</button>
                    </form>
                ` : '<div class="alert-box alert-success">All payments completed! ðŸŽ‰</div>'}
                
                <div class="payment-schedule">
                    <h4>Payment Schedule</h4>
                    <table class="schedule-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Due Date</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${loan.payments.map(payment => `
                                <tr>
                                    <td>${payment.paymentNumber}</td>
                                    <td>${new Date(payment.dueDate).toLocaleDateString()}</td>
                                    <td>$${payment.amount.toFixed(2)}</td>
                                    <td>
                                        <span class="payment-status ${payment.status}-status">
                                            ${payment.status.toUpperCase()}
                                        </span>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                
                <button type="button" class="btn btn-secondary" onclick="showTransactionScreen('loanMenu')" style="margin-top: 20px;">
                    Back to Loans
                </button>
            `;
        }

        // Make Payment
        function makePayment(event, loanId, paymentNumber) {
            event.preventDefault();
            
            const password = document.getElementById('paymentPassword').value;
            if (password !== currentUser.password) {
                showMessage('transactionMessage', 'Incorrect password!', 'error');
                return;
            }
            
            const amount = parseFloat(document.getElementById('paymentAmount').value);
            
            if (amount > currentUser.balance) {
                showMessage('transactionMessage', 'Insufficient funds!', 'error');
                return;
            }
            
            const loan = currentUser.loans.find(l => l.id === loanId);
            const payment = loan.payments.find(p => p.paymentNumber === paymentNumber);
            
            if (amount < payment.amount) {
                showMessage('transactionMessage', 'Payment amount must be at least the minimum payment!', 'error');
                return;
            }
            
            // Process payment
            currentUser.balance -= amount;
            currentUser.totalWithdrawals += amount;
            loan.paidAmount += amount;
            loan.remainingAmount -= amount;
            payment.status = 'paid';
            payment.paidDate = new Date().toISOString();
            payment.paidAmount = amount;
            loan.paidPayments++;
            
            // If overpaid, apply to next payment
            if (amount > payment.amount && loan.paidPayments < loan.totalPayments) {
                const overpayment = amount - payment.amount;
                const nextPendingPayment = loan.payments.find(p => p.status === 'pending' || p.status === 'overdue');
                if (nextPendingPayment && overpayment >= nextPendingPayment.amount) {
                    nextPendingPayment.status = 'paid';
                    nextPendingPayment.paidDate = new Date().toISOString();
                    loan.paidPayments++;
                }
            }
            
            // Check if loan is fully paid
            if (loan.paidPayments >= loan.totalPayments || loan.remainingAmount <= 0) {
                loan.status = 'paid';
                loan.remainingAmount = 0;
            }
            
            currentUser.transactions.push({
                type: 'Loan Payment',
                amount: -amount,
                date: new Date().toISOString(),
                description: `Payment #${paymentNumber} for ${loan.purpose} loan (${loan.id})`
            });
            
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showMessage('transactionMessage', `Payment of $${amount.toFixed(2)} processed successfully!`, 'success');
            updateDashboard();
            
            setTimeout(() => {
                viewLoanDetails(loanId);
            }, 2000);
        }

        // Pay Bill
        function payBill(billId) {
            const bill = currentUser.bills.find(b => b.id === billId);
            if (!bill) return;
            
            if (confirm(`Pay ${bill.name} bill of $${bill.amount.toFixed(2)}?`)) {
                if (bill.amount > currentUser.balance) {
                    alert('Insufficient funds!');
                    return;
                }
                
                currentUser.balance -= bill.amount;
                currentUser.totalWithdrawals += bill.amount;
                bill.paid = true;
                bill.paidDate = new Date().toISOString();
                
                currentUser.transactions.push({
                    type: 'Bill Payment',
                    amount: -bill.amount,
                    date: new Date().toISOString(),
                    description: `Paid ${bill.name} bill (${bill.category})`
                });
                
                users[currentUser.username] = currentUser;
                localStorage.setItem('bankingUsers', JSON.stringify(users));
                
                updateDashboard();
                showTransactionScreen('payBills');
            }
        }

        // Pay All Bills
        function payAllBills() {
            const unpaidBills = currentUser.bills.filter(b => !b.paid);
            const totalAmount = unpaidBills.reduce((sum, b) => sum + b.amount, 0);
            
            if (confirm(`Pay all ${unpaidBills.length} bills totaling $${totalAmount.toFixed(2)}?`)) {
                if (totalAmount > currentUser.balance) {
                    alert('Insufficient funds to pay all bills!');
                    return;
                }
                
                currentUser.balance -= totalAmount;
                currentUser.totalWithdrawals += totalAmount;
                
                unpaidBills.forEach(bill => {
                    bill.paid = true;
                    bill.paidDate = new Date().toISOString();
                    
                    currentUser.transactions.push({
                        type: 'Bill Payment',
                        amount: -bill.amount,
                        date: new Date().toISOString(),
                        description: `Paid ${bill.name} bill (${bill.category})`
                    });
                });
                
                users[currentUser.username] = currentUser;
                localStorage.setItem('bankingUsers', JSON.stringify(users));
                
                alert('All bills paid successfully!');
                updateDashboard();
                showTransactionScreen('payBills');
            }
        }

        // Create Savings Goal
        function createSavingsGoal() {
            const name = prompt('Goal Name (e.g., Vacation, New Car):');
            if (!name) return;
            
            const target = parseFloat(prompt('Target Amount ($):'));
            if (!target || target <= 0) {
                alert('Invalid amount!');
                return;
            }
            
            const months = parseInt(prompt('Target Months:'));
            if (!months || months <= 0) {
                alert('Invalid duration!');
                return;
            }
            
            const targetDate = new Date();
            targetDate.setMonth(targetDate.getMonth() + months);
            
            const goal = {
                id: 'GOAL' + Date.now(),
                name: name,
                target: target,
                current: 0,
                targetDate: targetDate.toISOString(),
                createdDate: new Date().toISOString()
            };
            
            currentUser.savingsGoals.push(goal);
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            showTransactionScreen('savings');
        }

        // Add to Savings
        function addToSavings(goalId) {
            const amount = parseFloat(document.getElementById('addAmount_' + goalId).value);
            
            if (!amount || amount <= 0) {
                alert('Please enter a valid amount!');
                return;
            }
            
            if (amount > currentUser.balance) {
                alert('Insufficient funds!');
                return;
            }
            
            const goal = currentUser.savingsGoals.find(g => g.id === goalId);
            if (!goal) return;
            
            currentUser.balance -= amount;
            goal.current += amount;
            
            currentUser.transactions.push({
                type: 'Savings Contribution',
                amount: -amount,
                date: new Date().toISOString(),
                description: `Added to savings goal: ${goal.name}`
            });
            
            users[currentUser.username] = currentUser;
            localStorage.setItem('bankingUsers', JSON.stringify(users));
            
            updateDashboard();
            showTransactionScreen('savings');
        }

        // Delete Account
        function deleteAccount() {
            if (confirm('Are you sure you want to delete your account? This action cannot be undone!')) {
                if (confirm('Final confirmation: Delete account with balance $' + currentUser.balance.toFixed(2) + '?')) {
                    delete users[currentUser.username];
                    localStorage.setItem('bankingUsers', JSON.stringify(users));
                    handleLogout();
                }
            }
        }

        // Back to Dashboard
        function backToDashboard() {
            document.getElementById('transactionScreen').classList.remove('active');
            document.getElementById('dashboardScreen').classList.add('active');
            clearMessage('transactionMessage');
            updateDashboard();
        }

        // Handle Logout
        function handleLogout() {
            currentUser = null;
            localStorage.removeItem('currentUser');
            document.getElementById('dashboardScreen').classList.remove('active');
            document.getElementById('transactionScreen').classList.remove('active');
            document.getElementById('authScreen').classList.add('active');
            document.getElementById('headerSubtitle').textContent = 'Secure â€¢ Fast â€¢ Reliable';
            document.getElementById('loginForm').reset();
            clearMessage('authMessage');
        }

        // Show Message
        function showMessage(elementId, message, type) {
            const messageEl = document.getElementById(elementId);
            messageEl.textContent = message;
            messageEl.className = 'message ' + type;
            messageEl.style.display = 'block';
        }

        // Clear Message
        function clearMessage(elementId) {
            const messageEl = document.getElementById(elementId);
            messageEl.style.display = 'none';
        }

        // Initialize on load
        init();
    
