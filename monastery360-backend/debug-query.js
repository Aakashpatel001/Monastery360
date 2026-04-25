
const query = `
  query GetHotels($monasteryId: String) {
    hotels(monasteryId: $monasteryId) {
      id
      name
      priceNumeric
      coords
    }
  }
`;

async function testQuery() {
  try {
    console.log("Sending query to http://127.0.0.1:4000/graphql...");
    const response = await fetch('http://127.0.0.1:4000/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        variables: { monasteryId: null }
      }),
    });

    console.log("Response status:", response.status);
    const result = await response.json();
    console.log("Result:", JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

testQuery();
