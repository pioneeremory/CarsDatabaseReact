async function basicFetch(url, payload) {
  const res = await fetch(url, payload)
  const body = await res.json()
  return body
}


export async function signup(context) {
  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(context)
  }
  const body = await basicFetch("http://127.0.0.1:8000/api/accounts/signup/",payload)
  return body
}

export async function login(context) {
  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(context)
  }
  const body = await basicFetch("http://127.0.0.1:8000/api/accounts/get-token/", payload)
  return body.token
}

export async function getWines(token) {
  const payload = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Token ${token}`
    }  }
  const body = await basicFetch("http://127.0.0.1:8000/api/v1/wines/", payload)
  return body.result
}
