const API_PATH = 'http://localhost:8000';

export async function get(url = "") {
  try {
    let response = await fetch(`${API_PATH}${url}`);
    response = await response.json();
    return response
  }
  catch (err) {
    console.log("error in calling get api", err)
  }
}