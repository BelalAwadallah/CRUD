// ==============================
// DOM Elements

const SearchInput=document.getElementById("searchInput");
// const ClearButton=document.getElementById("ClearButton"); // لا يوجد زر بهذا الـ ID في HTML حالياً
const ProductsTableBody=document.getElementById("productTableBody");
const ProductName=document.getElementById("productName");
const ProductCategory=document.getElementById("productCategory");
const ProductPrice=document.getElementById("productPrice");
const ProductDescription=document.getElementById("productDescription");
const AddButton=document.getElementById("addProductBtn");
const UpdateButton=document.getElementById("updateProductBtn");



// ==============================






// ==============================
// Product Data


let ProductList=[];

if (localStorage.getItem("ProductList") !== null) {
    ProductList = JSON.parse(localStorage.getItem("ProductList"));
    // هنستدعي دالة العرض عشان اول ما الصفحة تفتح تعرض الداتا الموجودة
    DisplayTable();
}

function GetInputValue() {
    var ProductObj={
        name:ProductName.value,
        category:ProductCategory.value,
        price:ProductPrice.value,
        description:ProductDescription.value
    }

    ProductList.push(ProductObj);
    localStorage.setItem("ProductList",JSON.stringify(ProductList));
    DisplayTable();

    ClearInput();

}



// ==============================

function ClearInput() {
    ProductName.value="";
    ProductCategory.value="";
    ProductPrice.value="";
    ProductDescription.value="";
}

// ==============================
// Create







// ==============================

// ==============================
// Read / Display




function DisplayTable() {
    let tableContent = ``;
    for (let i = 0; i < ProductList.length; i++) {
        tableContent += `
        <tr class="hover:bg-gray-50/50 transition-colors duration-200 border-b border-gray-100 last:border-0">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${ProductList[i].name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${ProductList[i].category}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-semibold">$${ProductList[i].price}</td>
            <td class="px-6 py-4 text-sm text-gray-500 max-w-xs truncate" title="${ProductList[i].description}">${ProductList[i].description}</td>
            <td class="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
<button 
    onclick="UpdateProduct(${i})"
    class="text-amber-600 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-md transition-colors duration-200">
    Update
</button>            </td>
            <td class="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
    <button 
        onclick="DeleteProduct(${i})"
        class="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition-colors duration-200">
        Delete
    </button>
</td>
            </tr>
            `;
        }
        // ProductsTableBody.innerHTML = tableContent;
        document.getElementById("productTableBody").innerHTML=tableContent;
        
        // إخفاء رسالة "لا توجد منتجات" إذا كان هناك منتجات
    const emptyState = document.getElementById("emptyState");
    if (emptyState) {
        if (ProductList.length > 0) {
            emptyState.classList.add("hidden");
        } else {
            emptyState.classList.remove("hidden");
        }
    }
    // AddButton.addEventListener("click",DisplayTable);
}

// ==============================

// ==============================
// Update
let updateIndex; // متغير لحفظ الـ index الخاص بالمنتج اللي بنعدله

function UpdateProduct(index) {
    updateIndex = index; // حفظ الـ index عشان نستخدمه لاحقاً لما ندوس تأكيد التعديل

    let product = ProductList[index];

    // وضع القيم في حقول الإدخال باستخدام المتغيرات الجاهزة فوق
    // ProductName.value = product.name;
    // ProductCategory.value = product.category;
    // ProductPrice.value = product.price;
    // ProductDescription.value = product.description;

    document.getElementById("productName").value = product.name;
    document.getElementById("productCategory").value = product.category;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productDescription").value = product.description;

    // إخفاء زر الإضافة وإظهار زر التعديل
    AddButton.classList.add("hidden");
    AddButton.classList.remove("flex");
    
    UpdateButton.classList.remove("hidden");
    UpdateButton.classList.add("flex");
}

// ==============================
function SaveUpdate() {

    if (updateIndex === null) {
        return;
    }

    let updatedProduct = {
        name: document.getElementById("productName").value,
        category: document.getElementById("productCategory").value,
        price: document.getElementById("productPrice").value,
        description: document.getElementById("productDescription").value
    };

    ProductList[updateIndex] = updatedProduct;

    // حفظ التعديلات في Local Storage
    localStorage.setItem("ProductList", JSON.stringify(ProductList));

    // إعادة عرض الجدول
    DisplayTable();

    // إخفاء زر التعديل وإظهار زر الإضافة
    UpdateButton.classList.add("hidden");
    UpdateButton.classList.remove("flex");
    AddButton.classList.add("flex");
    AddButton.classList.remove("hidden");

    // مسح الحقول
    ClearInput();

    // إعادة تعيين المتغير
    updateIndex = null;
}




// ==============================
// Delete


function DeleteProduct(index) {
    ProductList.splice(index, 1);
    localStorage.setItem("ProductList",JSON.stringify(ProductList));
    DisplayTable();
}
// ==============================

// ==============================
// Search
// ==============================

// ==============================
// Local Storage
// ==============================
