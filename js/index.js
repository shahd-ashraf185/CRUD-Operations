let nameInput = document.getElementById("fullName");
let numberInput = document.getElementById("phoneNumber");
let emailInput = document.getElementById("email");
let groupInput = document.getElementById("group");
let notsInput = document.getElementById("nots");
let favoriteInput = document.getElementById("Favorite");
let heartInput = document.getElementById("heart");
let searchInput = document.getElementById("searchData");
let update = document.getElementById("update");
let add = document.getElementById("add");
// console.log(searchInput.value);
let productList = [];

if (localStorage.getItem("productContainer")) {
  productList = JSON.parse(localStorage.getItem("productContainer"));
  displayData();
}

function addProduct() {
  add.classList.add("d-none");
  update.classList.remove("d-none");
  let product = {
    name: nameInput.value.trim(),
    phone: numberInput.value,
    email: emailInput.value,
    grop: groupInput.value,
    nots: notsInput.value.trim(),
    fav: favoriteInput.value,
    heart: heartInput.value,
  };
  productList.push(product);
  console.log(productList);
  localStorage.setItem("productContainer", JSON.stringify(productList));
  displayData();
  clearForm();
}

function displayData() {
  let cartona = "";
  let search = searchInput.value;
  console.log(search);

  for (let i = 0; i < productList.length; i++) {
    if (productList[i].name.toLowerCase().includes(search.toLowerCase())) { //search
      cartona += `
        <div class="col-12 col-md-12 col-lg-6">
                <div class="cont-all-contacts">
                  <div class="d-flex align-items-center">
                    <div class="icon-cont-all m-3">
                      <i class="fa-solid fa-k"></i>
                      <div class="lear-favorite">
                        <i class="fa-solid fa-star text-white"></i>
                      </div>

                      <div class="lear-emergency">
                        <i class="fa-solid fa-heart text-white"></i>
                      </div>
                    </div>

                    <div class="titel-cont-all">
                      <p class="m-0 fw-bold">${productList[i].name}</p>
                      <div class="d-flex">
                        <div class="tel-icon-cont">
                          <i class="fa-solid fa-phone"></i>
                        </div>
                        <div><span>${productList[i].phone}</span></div>
                      </div>
                    </div>
                  </div>

                  <div class="contact-email mx-3 mb-3 d-flex">
                    <div class="icon-email">
                      <i class="fa-solid fa-envelope"></i>
                    </div>
                    <div><span>${productList[i].email}</span></div>
                  </div>

                  <div class="contact-map mx-3 mb-3 d-flex">
                    <div class="icon-map">
                      <i class="fa-solid fa-location-dot"></i>
                    </div>
                    <div><span>${productList[i].nots}</span></div>
                  </div>

                  <div class="contact-email mx-3 mb-3 d-flex">
                    <div class="icon-email">friends</div>
                    <div class="item-emergency">
                <i class="fa-solid fa-heart-pulse"></i>
                      <span> Emergency </span>
                    </div>
                  </div>

                  <div class="end-contact d-flex justify-content-between">
                    <div class="icon-emil-and-tel d-flex mx-3 py-3">
                      <div class=" end-tel-icon">
                        <i class="fa-solid fa-phone"></i>
                      </div>
                      <div class="end-icon-email">
                        <i class="fa-solid fa-envelope"></i>
                      </div>
                    </div>

                    <div class="collection-of-icons  d-flex mx-3 py-3">
                      <div class="start-icon-end px-2 pt-2">
                        <i class="fa-regular fa-star"></i>
                      </div>
                       <div class="love-icon-end  px-2 pt-2">
                        <i class="fa-regular fa-heart"></i>
                      </div>
                       <div class="pen-icon-end  px-2 pt-2">
                        <i onclick="sendDatatFormUpdate(${i})" class="fa-solid fa-pen "></i>
                      </div>
                        <div  class="delet-icon-end  px-2 pt-2">
                        <i onclick="deleteItem(${i})" class="fa-solid fa-trash-can"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;
    }
  }
  document.getElementById("rowData").innerHTML = cartona;
}

function clearForm() {
  nameInput.value = null;
  numberInput.value = null;
  emailInput.value = null;
  favoriteInput.value = null;
  heartInput.value = null;
  groupInput.value = null;
  notsInput.value = null;
}

function deleteItem(i) {
  productList.splice(i, 1);
  localStorage.setItem("productContainer", JSON.stringify(productList));
  displayData();
}
let carntIndex = 0;
function sendDatatFormUpdate(i) {
  carntIndex = i;
  nameInput.value = productList[i].name;
  numberInput.value = productList[i].phone;
  emailInput.value = productList[i].email;
  favoriteInput.value = productList[i].fav;
  heartInput.value = productList[i].heart;
  groupInput.value = productList[i].grop;
  notsInput.value = productList[i].nots;
}

function upDate() {//نفس add
  let product = {
    name: nameInput.value.trim(),
    phone: numberInput.value,
    email: emailInput.value,
    grop: groupInput.value,
    nots: notsInput.value.trim(),
    fav: favoriteInput.value,
    heart: heartInput.value,
  };
  
  productList.splice(carntIndex, 1, product); //? Replace the old product with the updated product
  //? Save the updated list to localStorage
  localStorage.setItem("productContainer", JSON.stringify(productList));
  displayData(); //? Refresh the displayed product data
  clearForm(); //? Clear the input form
  update.classList.add("d-none");
  add.classList.remove("d-none");
}