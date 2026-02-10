describe('Signup Flow Automation', () => {

    it('should complete the signup process successfully', () => {
        
        
        
        const serverId = Cypress.env('MAILOSAUR_SERVER_ID')
        const testEmail = `aashish${Date.now()}@${serverId}.mailosaur.net`

        cy.visit('https://authorized-partner.vercel.app/')
        cy.contains('Get Started').click()
        cy.contains('Register Your Agency').should('be.visible')
        cy.get('#remember').click()
        cy.get('#remember').should('have.attr','aria-checked','true')
        cy.contains('Continue').click()

        cy.contains('1. Set up your Account').should('be.visible')
        cy.contains('Provide your personal details.').should('be.visible')

        cy.get('input[placeholder="Enter Your First Name"]').type('Aashish')
        cy.get('input[placeholder="Enter Your Last Name"]').type('Pandey')
        cy.get('input[placeholder="Enter Your Email Address"]').type(testEmail)

        cy.contains('+977').should('be.visible')    
        //random number starting with 98
        const randomPhone = '98' + Math.floor(10000000 + Math.random() * 90000000)
        cy.get('[name="phoneNumber"]').type(randomPhone)

        //for the password and confirm password
        cy.get('[name="password"]').type('Asis@1234')
        cy.get('[name="confirmPassword"]').type('Asis@1234')
        cy.contains('Next').click()



        //another page for email verification code
        cy.wait(3000)
        cy.contains('Email Verification code').should('be.visible')

        cy.mailosaurGetMessage(serverId, {
            sentTo: testEmail
        }).then(email => {
            const emailBody = email.text.body
            const code = emailBody.match(/\b\d{6}\b/)[0]
            
            cy.get('input').first().type(code)
        })

        cy.contains('Verify Code').click()
        cy.url().should('not.include', 'verify')

        //Agency details page
         cy.contains('2. Agency Details').should('be.visible')
         cy.contains('About your Agency').should('be.visible')

         //for agency name
         cy.get('[name="agency_name"]').type('pandey solutions')
         //for role in agency
         cy.get('[name="role_in_agency"]').type('intern guy')  
        //for email of agency
        cy.get('[name="agency_email"]').type('pandey.solutions@gmail.com')
        //for website of agency
        cy.get('[name="agency_website"]').type('www.pandeysolutions.com')
        //for the address of comany
        cy.get('[name="agency_address"]').type('Kathmandu,Nepal')
        //for region of Operation
        cy.contains('Select Your Region of Operation').click()
        cy.contains('Australia').click()

        //there is back and next button in this page, we will click on next button

        cy.contains('Next').click()

        //Professional Experience page
cy.contains('3. Professional Experience').should('be.visible')

//click dropdown
cy.get('button[role="combobox"]').first().click({force: true})
cy.wait(1000)

//find and click option directly
cy.get('[role="option"]').first().click({force: true})


//number of students
cy.get('input[placeholder="Enter an approximate number."]').clear().type('10')

//focus area
cy.get('input[placeholder="E.g., Undergraduate admissions to Canada."]').clear().type('Software Development')

//success metrics
cy.get('[name="success_metrics"]').clear().type('90% placement')

//services - uncheck Career Counseling, check others
cy.contains('Career Counseling').click({force: true})
cy.contains('Admission Applications').click({force: true})

//click next
cy.contains('Next').click()

//verification and perferences page


cy.contains('Provide Business Details and Set Preferences').should('be.visible')

//Enter business registration number
cy.get('input[placeholder="Enter your registration number"]').type('REGAASHISH9091')

//select preferred countries dropdown
cy.contains('Select Your Preferred Countries').click({force: true})
cy.wait(500)
cy.contains('Australia').click({force: true})
//close dropdown by clicking outside or pressing escape
cy.get('body').type('{esc}')

//select preferred institution types - checkboxes
cy.contains('Universities').click()
cy.contains('Colleges').click()

//enter certification details (optional)
cy.get('input[placeholder="E.g., ICEF Certified Education Agent"]').type('ICEF Certified')

//upload first document
cy.get('input[type="file"]').first().selectFile('cypress/fixtures/test-document.pdf', {force: true})

//wait for upload to complete
cy.wait(2000)

//submit the form
cy.contains('Submit').click()



})
    

    
}) 