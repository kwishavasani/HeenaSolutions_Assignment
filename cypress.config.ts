// import { defineConfig } from "cypress";
// // const { defineConfig} = require("cypress");


//     // allowCypressEnv: false,
//   // module.exports = defineConfig({

//   export default defineConfig({

//   e2e: {
    
//       // implement node event listeners here
//       baseUrl : 'http://localhost:4200/'

//       setupNodeEvents(on, config) {
//         },
//   },
// });


import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});



