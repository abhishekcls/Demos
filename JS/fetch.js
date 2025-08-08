async function fetchWithErrorHandling() {
    try {
      const response = await fetch("http://localhost:3000/api/items");
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  fetchWithErrorHandling();

  const response = fetch("http://localhost:3000/api/items");
  response.then(res => res.json())