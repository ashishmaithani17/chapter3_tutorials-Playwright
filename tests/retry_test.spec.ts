// Command to repeat


// npx playwright test name.spec.ts --repeat-each=2 

//Automatically Retry

// In config file 

// retries : process.env.CI ? 2 : 2,

// so the first 2 is for CI CD env
// and second 2 is for local env