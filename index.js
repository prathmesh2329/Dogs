const img = document.getElementById("image");
const btn = document.getElementById("btn");
btn.addEventListener("click", async ()=>{
  try{
 const response = await fetch("https://dog.ceo/api/breeds/image/random");
 const data = await response.json();
 img.src = data.message;
} catch (err){
  console.log("error occurred");
}
})