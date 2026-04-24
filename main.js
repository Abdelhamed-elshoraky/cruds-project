var title = document.getElementById("title");
var price = document.getElementById("price");
var taxes = document.getElementById("taxes");
var ads = document.getElementById("ads");
var discount = document.getElementById("discount");
var total = document.getElementById("total");
var count = document.getElementById("count");
var category = document.getElementById("category");
var submit = document.getElementById("submit");

var mood = 'create';
var tmp;




//get total

function getTotal(){
    if (price.value != '') {
        var result = (+price.value + +taxes.value + +ads.value) 
         - +discount.value;
         total.innerHTML = result;
         total.style.background = '#040';
    }else{
        total.innerHTML = '';
        total.style.background = '#a00d02';
    }
    
}


//create product
var dataPro;
if (localStorage.product != null) {
    dataPro = JSON.parse(localStorage.product)
}else{
    dataPro = [];
}


submit.onclick = function (){
    var newPro = {
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value,
    }


    if (mood === 'create') {
        if (newPro.count > 1) {
        for (var i = 0; i < newPro.count; i++){
            dataPro.push(newPro);
        }
        }else{
        dataPro.push(newPro);
        }
    }else{
        dataPro[tmp] = newPro;
        mood = 'create';
        submit.innerHTML = 'create';
    }

    // if (newPro.count > 1) {
    //     for (var i = 0; i < newPro.count; i++){
    //         dataPro.push(newPro);
    //     }
    // }else{
    //     dataPro.push(newPro);
    // }
    

//save localstorage

    localStorage.setItem("product", JSON.stringify(dataPro))
    console.log(newPro);
    
    clearData();
    showData();
}

//clear inputs

function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}


//read

function showData(){
    getTotal()
    var table = '';
    for (var i = 0; i < dataPro.length; i++){
        table += `
              <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td>
                <button onclick="updateData(${i})" id="update">update</button>
                </td>
                <td><button onclick="deleteData(${i})" id="delete">delete</button></td> 
              </tr> 
        `
        
    }
    document.getElementById('tbody').innerHTML = table;

    var btnDelete = document.getElementById('deleteAll');
    if (dataPro.length > 0) {
        btnDelete.innerHTML = `
        <button onclick="deleteAll()">Delete All(${dataPro.length})</button>
        `
    }else{
        btnDelete.innerHTML = '';
    }
}
showData();



//delete

function deleteData(i){
    
    dataPro.splice(i,1);
    localStorage.product = JSON.stringify(dataPro);
    showData();
}

// delete All 

function deleteAll(){
    localStorage.clear();
    dataPro.splice(0);
    showData();
}


//update

function updateData(i){
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;
    getTotal();
    count.style.display = 'none';
    category.value = dataPro[i].category;
    submit.innerHTML = 'Update';
    mood = 'update';
    tmp = i;
    scroll({
        top: 0,
        behavior: "smooth",
    })
}








 


//count
//search 
//clean data