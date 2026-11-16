async function getStarWarsPeople() {
  try {
    const response = await fetch("https://swapi.dev/api/people/");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.results);
  } catch (error) {
    console.error("Could not fetch SWAPI data:", error.message);
  }
}

getStarWarsPeople();