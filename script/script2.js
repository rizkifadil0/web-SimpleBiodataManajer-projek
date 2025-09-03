document.addEventListener("DOMContentLoaded", () => {
  const backBtn = document.getElementById("backBtn");
  const inputNama = document.getElementById("inputNama");
  const inputNim = document.getElementById("inputnim");
  const inputDes = document.getElementById("inputDes");
  const addBtn = document.getElementById("addBtn");
  const resultBox = document.getElementById("resultBox");

  let data = JSON.parse(localStorage.getItem("data")) || [];
  render();

  function save() {
    localStorage.setItem("data", JSON.stringify(data));
  }

  function render() {
    resultBox.innerHTML = "";
    data.forEach((namadata, index) => {
      const item = document.createElement("div");
      item.className = "item";
      const h3 = document.createElement("h3");
      h3.textContent = JSON.stringify(namadata.nama);
      h3.className = "isi-item";
      const h4 = document.createElement("h4");
      h4.textContent = JSON.stringify(namadata.nim);
      h4.className = "isi-item";
      const h5 = document.createElement("h5");
      h5.textContent = "Deskripsi :";
      h5.className = "isi-item";
      const p = document.createElement("p");
      p.textContent = JSON.stringify(namadata.deskripsi);
      p.className = "isi-item";
      const dltBtn = document.createElement("button");
      dltBtn.innerHTML = "&times;";
      dltBtn.className = "dltBtn";
      dltBtn.addEventListener("click", () => {
        data.splice(index, 1);
        save();
        item.remove();
      });
      item.appendChild(h3);
      item.appendChild(h4);
      item.appendChild(h5);
      item.appendChild(p);
      item.appendChild(dltBtn);
      resultBox.appendChild(item);
    });
  }

  //addnbutton
  addBtn.addEventListener("click", () => {
    const nama = inputNama.value.trim();
    const nim = inputNim.value.trim();
    const desk = inputDes.value.trim();
    if (nama === "" || nim === "" || desk === "") {
      alert("Jangan Ada Yang kosong");
      return;
    } else {
      const item = document.createElement("div");
      item.className = "item";
      const h3 = document.createElement("h3");
      h3.textContent = nama;
      h3.className = "isi-item";
      const h4 = document.createElement("h4");
      h4.textContent = nim;
      h4.className = "isi-item";
      const h5 = document.createElement("h5");
      h5.textContent = "Deskripsi :";
      h5.className = "isi-item";
      const p = document.createElement("p");
      p.textContent = desk;
      p.className = "isi-item";
      const dltBtn = document.createElement("button");
      dltBtn.innerHTML = "&times;";
      dltBtn.className = "dltBtn";
      dltBtn.addEventListener("click", () => {
        item.remove();
      });
      item.appendChild(h3);
      item.appendChild(h4);
      item.appendChild(h5);
      item.appendChild(p);
      item.appendChild(dltBtn);
      resultBox.appendChild(item);

      data.push({ nama: nama, nim: nim, deskripsi: desk });
      save();

      inputNama.value = "";
      inputNim.value = "";
      inputDes.value = "";
    }
  });

  //back button
  backBtn.addEventListener("click", () => {
    window.location.href = "../index.html";
  });
});
