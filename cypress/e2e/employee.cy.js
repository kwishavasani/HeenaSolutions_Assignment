// /// <reference types="cypress" />

// describe ('Employee Test', ()=>{

//     it ('should add employee', () => {

//      cy.visit ('http://localhost:4200/');


//      cy.get('input[placeholder="Emp_code"]').type("501");
//      cy.get('input[placeholder="Department"]').type("Sales");
//      cy.get('input[placeholder="Name"]').type("Akansha Mehra");
//      cy.get('input[placeholder="Address"]').type("Bodakdev");
//      cy.get('input[placeholder="city"]').type("Ahmedabad");

//     //  cy.intercept('POST', 'http://localhost:3000/employees').as('addEmployee');

//      cy.contains('Add').click();

//     //  cy.url().should('include', '/list');

//     });

//    it ('should display employee in the list', ()=> {
//      cy.visit('http://localhost:4200/list');


//     cy.contains('Akansha Mehra', { timeout: 10000 }).should('exist');
//    });

// });


/// <reference types="cypress" />

describe('Employee Test', () => {

  it('should add employee', () => {

    cy.visit('http://localhost:4200/add');

    cy.get('input[placeholder="Emp_code"]').type('9001');
    cy.get('input[placeholder="Department"]').type('IT');
    cy.get('input[placeholder="Name"]').type('Kwisha');
    cy.get('input[placeholder="Address"]').type('ShyamNagar');
    cy.get('input[placeholder="city"]').type('Amreli');

    cy.contains('Add').click();

    cy.wait(3000);

  });

  it('should display employee in the list', () => {

    cy.visit('http://localhost:4200/list');

    cy.contains('View Employees').dblclick();

    cy.wait(5000);

    cy.contains('Kwisha').should('exist');

  }); 

});




