#Signup Automation Project

#Project Overview
Automated end-to-end signup flow for https://authorized-partner.vercel.app/ using cypress

## Tech Stack
- Language: JavaScript
- Automation Tool: Cypress
- Test Type: End-to-End (E2E)
- Reporting: Mochawesome
- OS: Windows 11
- Browser: Chrome 
- Email Generation: Mailosaur

#Prerequisites
before starting this project i downloaded and added following:
- Node.js
- npm(it comes with Node.js)
- GIT
- Mailosaur Account(which helps to create free dummty emails)

#set up Mailosaur
```bash
npm install --save-dev cypress-mailosaur
```

### 4. Configure Mailosaur

1. Create free account at https://mailosaur.com/
2. Get your **API Key**:
   - Login to Mailosaur
   - Click "API Keys" in left sidebar
   - Click "Create standard key"
   - Copy the key
3. Get your **Server ID**:
   - Click "Home" or "Servers"
   - Copy the Server ID shown (e.g., `fgjktd7s`)

4. Add to `cypress.config.js`:
```javascript
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    env: {
      MAILOSAUR_API_KEY: 'your-api-key-here',
      MAILOSAUR_SERVER_ID: 'your-server-id-here'
    }
  }
})
```
### 5. Add Mailosaur Support

In `cypress/support/e2e.js`, add this line at the top:
```javascript
import 'cypress-mailosaur'
```



## How to Run the Tests

### Step 1
```bash
npx cypress open
```
1.Cypress Test Runner will Open
2.Click on **E2E Testing**
3.Choose the browser(i selected chrome)
4.Click **Start E2E Testing**
5.Select `signup_automation_script.cy.js`
6.Now the test runs

## Test Data Used

### Personal Information
- **First Name**: Aashish
- **Last Name**: Pandey
- **Email**: Auto-generated (unique per test via Mailosaur)
- **Phone**: Randomly generated 10-digit number
- **Password**: Asis@1234

### Agency Details
- **Agency Name**: pandey Solutions
- **Role**: intern guy
- **Agency Email**: pandey.solutions@gmail.com
- **Website**: www.pandeysolutions.com
- **Address**: Kathmandu, Nepal
- **Region**: Australia

### Professional Experience
- **Years of Experience**: 1 year
- **Students Recruited**: 10
- **Focus Area**: Software Development
- **Success Metrics**: 90%
- **Services**: Career Counseling, Admission Applications

### Business Verification
- **Registration Number**: REG123456789
- **Preferred Countries**: Australia, Canada
- **Institution Types**: Universities, Colleges
- **Certification**: ICEF Certified
- **Documents**: Auto-uploaded test PDF

## Features

 **Fully Automated** - No manual intervention required
 **Email Verification** - Automatic code retrieval from Mailosaur
 **Unique Data** - Each run uses unique email and phone
 **Multi-page Flow** - Handles all 4 signup pages
 **File Upload** - Automated document upload


## Test Execution Flow

1.  Accept Terms & Conditions
2.  Fill Personal Details (Page 1)
3.  Automatic Email Verification
4.  Fill Agency Details (Page 2)
5.  Complete Professional Experience (Page 3)
6.  Upload Business Documents (Page 4)
7.  Submit Verification & Preferences



