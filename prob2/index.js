let main = document.getElementById("main")

let api = "https://dummyjson.com/products/search?q=phone"

async function getData() {

  let res = await fetch(api)

  let data = await res.json()

  data.products.map(({ title, price, thumbnail }) => {
    
    let name = document.createElement("h5");
    name.innerText = title;
    let p = document.createElement("h6");
    p.innerText = `$${price}`
    let img = document.createElement("img")
    img.src = thumbnail
    img.alt = title
    let div = document.createElement("div")
    div.append(img, name, p)
    main.append(div)
  })
}
getData()
