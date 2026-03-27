// let products = [
//     {id: 1,name: "Laptop Dell XPS 13",price: 28500000,amount: 12},
//     {id: 2,name: "Chuột Logitech MX Master",price: 1850000,amount: 34},
//     {id: 3,name: "Bàn phím Keychron K2",price: 2200000,amount: 7},
//     {id: 4,name: "Áo thun Basic Uniqlo",price: 390000,amount: 0},
//     {id: 5,name: "Cà phê rang xay 500g",price: 185000,amount: 58},
// ];
// localStorage.setItem("myProducts",JSON.stringify(products));
let products = JSON.parse(localStorage.getItem("myProducts"));
let listPro = document.getElementById("tbody");
let btnSub = document.getElementById("btnSubmit");
let namePro = document.getElementById("iName");
let pricePro = document.getElementById("iPrice");
let amountPro = document.getElementById("iStock");
let inputFind = document.getElementById("searchInput");
let editId = 0;
let indexId = 0;
renderPro(products);
btnSub.addEventListener("click",function(e){
    e.preventDefault();
    submitForm();
});
inputFind.addEventListener("input",renderPro)
function submitForm(){
    if(editId != 0){
        products[indexId].name = namePro.value;
        products[indexId].price = pricePro.value;
        products[indexId].amount = amountPro.value;
        validate(namePro.value,pricePro.value,amountPro.value);
        if(flag = 1){
            return ;
        }
        formTitle.textContent = "Thêm sản phẩm mới"
        btnSubmit.textContent = "Thêm sản phẩm";
        editId = 0;
        indexId = 0;
        alert("Cập nhật sản phẩm thành công!");
    }else{
        validate(namePro.value,pricePro.value,amountPro.value);
        let id = products.length !== 0 ? products[products.length - 1].id + 1 : 1;
        let newProduct = {
        id,
        name: namePro.value,
        price: +pricePro.value,
        amount: +amountPro.value
        };
    products.push(newProduct);
    }
    localStorage.setItem("myProducts",JSON.stringify(products));
    renderPro(products);
    namePro.value ="";
    pricePro.value = "";
    amountPro.value = "";
}
function renderPro(list){
        listPro.innerHTML = "";
        let key = inputFind.value.trim().toLowerCase();
        let result = products.filter(value => value.name.toLowerCase().includes(key));
    
    result.forEach(Value => {
        listPro.innerHTML += `
        <tr id="row-SPJ806NEC">
                <td>${Value.id}</td>
                <td class="td-name">${Value.name}</td>
                <td class="td-price">${Value.price} ₫</td>
                <td class="center" style="font-weight: 700">${Value.amount}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="update(${Value.id})" >✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deletePro(${Value.id})">✕ Xóa</button>
                  </div>
                </td>
        </tr>
        `
    });
}
function update(id){
    editId = products.find(value => id == value.id);
    indexId = products.findIndex(value => id == value.id);
    namePro.value = editId.name;
    pricePro.value = +editId.price;
    amountPro.value = +editId.amount;
    formTitle.textContent = "Chỉnh sửa sản phẩm";
    btnSubmit.textContent = "Lưu thay đổi";
}
function deletePro(id){
    let Confirm = confirm("Bạn có muốn xóa hay không!")
    if(Confirm){
        products = products.filter(value => value.id !== id);
        localStorage.setItem("myProducts",JSON.stringify(products));
        products = products.map((value,index) => {
        value.id = index + 1;
        return value;
    });
        renderPro(products);
    }
}




