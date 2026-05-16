let url = "http://universities.hipolabs.com/search?country=India";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
  let inpBox = document.querySelector("input");
  let stateName = inpBox.value.trim().toLowerCase();
  inpBox.value = ""; // clear input

  let colleges = await getColleges();
  let filtered = colleges.filter(col => 
    col["state-province"] && 
    col["state-province"].toLowerCase().includes(stateName)
  );

  Show(filtered);
});

function Show(colleges) {
  let list = document.querySelector("#list");
  list.innerText = "";

  if (colleges.length === 0) {
    list.innerText = "No colleges found in this state.";
    return;
  }

  for (let col of colleges) {
    let li = document.createElement("li");
    li.innerText = `${col.name} (${col["state-province"] || "Unknown"})`;
    list.appendChild(li);
  }
}

async function getColleges() {
  try {
    let res = await axios.get(url);
    return res.data;
  } catch (e) {
    console.log("error", e);
    return [];
  }
}
