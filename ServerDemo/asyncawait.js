/*In JavaScript, async and await are used to handle asynchronous operations in a cleaner and more readable way compared to traditional promises or callbacks. Here's a concise explanation:

Key Concepts

async Function:

Declares a function as asynchronous.
Always returns a promise, even if the function doesn't explicitly return one.
Allows the use of await inside it.

await Keyword:

Pauses the execution of the async function until the promise is resolved or rejected.
Can only be used inside an async function.
Example: Using async and await
Copy the code*/
// Simulating an asynchronous operation
function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data fetched!"), 2000);
  });
}

// Using async/await
async function getData() {
  console.log("Fetching data...");
  const result = await fetchData(); // Waits for the promise to resolve
  console.log(result); // Logs: "Data fetched!"
}

getData();
/*
Advantages
Improved Readability: Makes asynchronous code look synchronous.
Error Handling: Use try...catch for better error management.
Chaining Simplified: Avoids "callback hell" or complex .then() chains.
Error Handling Example
Copy the code
async function fetchWithErrorHandling() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

fetchWithErrorHandling();

Important Notes
await only works with promises.
If a promise is rejected and not handled, it will throw an error.
Use async/await for better control over asynchronous flows.

This approach simplifies working with asynchronous operations, making your code more maintainable and easier to debug!
*/