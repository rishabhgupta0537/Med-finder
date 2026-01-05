let medicines = [
  {
    name: "Paracetamol",
    price: "Rs. 20–30 per 10 tablets",
    image:
      "https://5.imimg.com/data5/SELLER/Default/2022/9/QR/AF/MV/69966959/paracip-paracetamol-650-tablet.jpg",
    alternatives: [
      {
        name: "Crocin",
        manufacturer: "GSK",
        image:
          "https://cdn01.pharmeasy.in/dam/products_otc/H45820/crocin-650-tablet.jpg",
      },
      {
        name: "Dolo 65",
        manufacturer: "Micro Labs",
        image:
          "https://assets.truemeds.in/Images/ProductImage/TM-TACR1-011691.png",
      },
      {
        name: "Calpol",
        manufacturer: "GSK",
        image:
          "https://drugstreet.in/wp-content/uploads/2023/12/1000046750.jpg",
      },
    ],
  },

  {
    name: "Daraprin",
    price: "Rs. 250",
    image: "https://dwaey.com/medrg/upload/1723992724.png",
    alternatives: [
      {
        name: "Daramin",
        manufacturer: "Indica Labs",
        image: "https://www.netmeds.com/images/product-v1/600x600/1136339.jpg",
      },
    ],
  },

  {
    name: "Zytiga",
    price: "Rs. 75000",
    image:
      "https://assets.mrmed.in/product-images/product-images-1719919503102.jpg",
    alternatives: [
      {
        name: "Mytera",
        manufacturer: "Mylan Pharma",
        image: "https://onemg.gumlet.io/cx456kwz.jpg",
      },
      {
        name: "Abitate",
        manufacturer: "RPG Life Sciences",
        image:
          "https://assets.mrmed.in/product-images/product-images-1632405352428.jpg",
      },
    ],
  },

  {
    name: "Glivec",
    price: "Rs. 6600",
    image: "https://onemg.gumlet.io/a0f76dfdb04146cfb0ec1f5099800eb6.jpg",
    alternatives: [
      {
        name: "Veenat",
        manufacturer: "Natco Pharma",
        image: "https://onemg.gumlet.io/a5f53d8d234d45a695d7c6f59707c652.jpg",
      },
    ],
  },

  {
    name: "Combiflam",
    price: "Rs. 20–30",
    image:
      "https://images.apollo247.in/pub/media/catalog/product/c/o/combiflam_tablet.png",
    alternatives: [
      {
        name: "Ibuprofen",
        manufacturer: "Abbott",
        image: "https://5.imimg.com/data5/ibuprofen-tablet.png",
      },
      {
        name: "Brufen",
        manufacturer: "Abbott",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYUmWwHGkFj5M1SKY0GM-af-pHOyLMcLqRdQ",
      },
    ],
  },

  {
    name: "Disprin",
    price: "Rs. 10–20",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfABbWyZY3yywBJtf60mpv4GyfpwTHVj5yGA",
    alternatives: [
      {
        name: "Ecosprin",
        manufacturer: "USV",
        image:
          "https://assets.truemeds.in/Images/ProductImage/TM-TACR1-012745.png",
      },
      {
        name: "Aspirin",
        manufacturer: "Bayer",
        image:
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCeIfr0UEUuInFvEhsJRyF3aVQKXuaMSIalA",
      },
    ],
  },

  {
    name: "ORS",
    price: "Rs. 15–25",
    image: "https://cdn01.pharmeasy.in/dam/products_otc/W81928.jpg",
    alternatives: [
      {
        name: "Electral",
        manufacturer: "FDC Ltd",
        image: "https://m.media-amazon.com/images/I/81jrDrIJoNL.jpg",
      },
      {
        name: "ORSL",
        manufacturer: "Dabur",
        image:
          "https://images.apollo247.in/pub/media/catalog/product/o/r/ors0011.jpg",
      },
    ],
  },

  {
    name: "Vicks Vaporub",
    price: "Rs. 40–60",
    image: "https://cdn01.pharmeasy.in/dam/products_otc/181140.jpg",
    alternatives: [
      {
        name: "Zandu Balm",
        manufacturer: "Emami",
        image: "https://m.media-amazon.com/images/I/617dG3SoVKL.jpg",
      },
      {
        name: "Amrutanjan",
        manufacturer: "Amrutanjan",
        image: "https://cdn01.pharmeasy.in/dam/products_otc/010715.jpg",
      },
    ],
  },
  {
    name: "Digene",
    price: "Rs.20-40",
    image:
      "https://cdn01.pharmeasy.in/dam/products_otc/255390/digene-gel-acidity-gas-relief-200ml-mint-flavour-sugar-free-2-1710939921.jpg",
    alternatives: [
      {
        name: "ENO",
        manufacturer: "GlaxoSmithKine",
        image:
          "https://i-cf65.ch-static.com/content/dam/cf-consumer-healthcare/nutrition-eno/en_IN/home/mobile/homepage-header-carousal-1-v3_mobile.jpg?auto=format",
      },
      {
        name: "Gleusil",
        manufacturer: "Pfizer",
        image:
          "https://images.apollo247.in/pub/media/catalog/product/G/E/GEL0002_3_1.jpg",
      },
    ],
  },
];

let medicineList = document.getElementById("medicineList");
let homePage = document.getElementById("homePage");
let altPage = document.getElementById("altPage");
let mainMedicine = document.getElementById("mainMedicine");
let altList = document.getElementById("altList");

// SHOW MEDICINES
function showMedicines(list) {
  medicineList.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    medicineList.innerHTML += `
      <div class="medicineCard" onclick="openAlt('${list[i].name}')">
        <img src="${list[i].image}">
        <div>
          <h4>${list[i].name}</h4>
          <p>${list[i].price}</p>
        </div>
      </div>
    `;
  }
}

// OPEN ALTERNATIVES
function openAlt(name) {
  homePage.style.display = "none";
  altPage.style.display = "block";

  for (let i = 0; i < medicines.length; i++) {
    if (medicines[i].name === name) {
      let med = medicines[i];

      mainMedicine.innerHTML =
        med.name + "<br><small>" + med.price + "</small>";

      altList.innerHTML = "";

      for (let j = 0; j < med.alternatives.length; j++) {
        altList.innerHTML += `
          <div class="medicineCard">
            <img src="${med.alternatives[j].image}">
            <div>
              <h4>${med.alternatives[j].name}</h4>
              <p>${med.alternatives[j].manufacturer}</p>
            </div>
          </div>
        `;
      }
      break;
    }
  }
}

// SEARCH
function searchMedicine(value) {
  let result = [];

  for (let i = 0; i < medicines.length; i++) {
    if (medicines[i].name.toLowerCase().includes(value.toLowerCase())) {
      result.push(medicines[i]);
    }
  }

  showMedicines(result);
}

// BACK BUTTON
function goBack() {
  altPage.style.display = "none";
  homePage.style.display = "block";
}

// LOAD ON START
showMedicines(medicines);
     