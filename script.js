const inventorydiv =document.getElementById("productInventory")
const productdiv=document.getElementById("productdetails")
const product1div=document.getElementById("productdetails1")
const inventorybutton=document.getElementById("Inventarybutton")
const deletebutton=document.getElementById("delete")
const SelectProduct=document.getElementById("selectProduct")
const AddToBill=document.getElementsByClassName("btn-bill")[0];
const ShowTableFirstdiv=document.getElementById("showtablefirstdiv")
const CustomerInvoice=document.getElementById("Customerinvoice")
const clearButton=document.getElementById("cl_btn")
const printbutton=document.getElementById("pr_btn")

//   localStorage.clear();
 
 var getdata = JSON.parse(localStorage.getItem("inventorydata")) || [];
var editindex = null;   

inventorybutton.addEventListener("click", function() {
    let input = document.querySelectorAll("input");
    let product_name = input[0].value.trim(); 
    let price = input[1].value.trim();
    let quantity = input[2].value.trim();


    if (product_name === "" || price === "" || quantity === "") {
        alert("Please...Fill all the fields");
        return;
    }

    
    var inventorydata = {
        productname: product_name,
        productPrice: price,
        productQuantity: quantity
    };
   
    
    if (editindex == null) {
        
        getdata.push(inventorydata);
    } else {
    
        getdata[editindex] = inventorydata;
        editindex = null; 
    }

    
    localStorage.setItem("inventorydata", JSON.stringify(getdata));

    
    showData();
    input[0].value = "";
    input[1].value = "";
    input[2].value = "";
});

        
   function showData(){
    
         product1div.innerHTML = "";
          getdata.forEach((item ,index)=> {
          product1div.innerHTML+=`<tr> 
          
            <td>${index + 1}</td>
            <td>${item.productname}</td>
            <td>₹${item.productPrice}</td>
            <td>
  ${Number(item.productQuantity) < 3 
    ? `${item.productQuantity} pcs <span style="color: red; font-weight: bold;">(Low Stock)</span>` 
    : `${item.productQuantity} pcs`}
</td>

           <td style="display: flex; gap: 12px; justify-content: center; align-items: center;">
           <button style="background-color: blue;border:1px solid black; color: white;  border-radius: 5px; height: 30px; width: 60px; cursor: pointer;" onclick="updateData(${index});loadProductDropdown()">Edit</button>
            <button style="background-color: #DC3545; color: white; border: 1px solid black; border-radius: 5px; height: 30px; width: 60px; cursor: pointer;" onclick="delete_data(${index})">Delete</button>

</td>
       </tr> ` 
   })
     }


     function delete_data(index){
         
         getdata.splice(index,1)
         localStorage.setItem("inventorydata", JSON.stringify(getdata));
         showData();     
    }     

   
   function updateData(index){
     
    var myInventoryList = JSON.parse(localStorage.getItem("inventorydata")) || [];
     
    document.getElementById("product_name_id").value=  myInventoryList[index].productname; 
     document.getElementById("price_id").value= myInventoryList[index].productPrice; 
     document.getElementById("quantity_id").value= myInventoryList[index].productQuantity; 
     editindex=index;

    } 
function loadProductDropdown() {
    var myInventoryList = JSON.parse(localStorage.getItem("inventorydata")) || []; 
     var myInventoryList2 = JSON.parse(localStorage.getItem("myinventorylist2")) || []; 

    var myInventoryList2 = [...myInventoryList];
localStorage.setItem("myinventorylist2", JSON.stringify(myInventoryList2));
    SelectProduct.innerHTML = `<option value="">select product</option>`;

    myInventoryList2.forEach((item1, index) => { 
        SelectProduct.innerHTML += `<option value="${index}">${item1.productname} (₹${item1.productPrice})</option>`; 
    });
}
SelectProduct.addEventListener("focus", loadProductDropdown);



function AddBillItems() {
    var myInventoryList2 = JSON.parse(localStorage.getItem("myinventorylist2")) || [];
      var selectedIndex = SelectProduct.value;
    var selectedProduct = myInventoryList2[selectedIndex];

    ShowTableFirstdiv.innerHTML += `
          <table>
           <thead   >
     <tr>
      </tr>
      </thead>
     <tbody id="showtablefirstdiv">
     <tr>
         <td style="padding-top:20px; padding-left:07px">${selectedProduct.productname}</td>
         <td style="padding-top:20px;  padding-left:1px">₹${selectedProduct.productPrice}</td>
         <td style="padding-top:20px">${selectedProduct.productQuantity}</td>
         <td style="padding-top:20px">₹${selectedProduct.productPrice * selectedProduct.productQuantity}</td>
          <td style="padding-top:20px; cursor: pointer;" onclick="action(${selectedIndex},this)">❌</td>
      </tr>
     </tbody>
                
     </table>
                
    `;
    
}
function action(index,element){
     var myInventoryList2 = JSON.parse(localStorage.getItem("myinventorylist2")) || [];
        myInventoryList2.splice(index, 1);
        console.log(myInventoryList2)
     localStorage.setItem("myinventorylist2", JSON.stringify(myInventoryList2));
     
    element.parentElement.remove()
   
}
AddToBill.addEventListener("click", AddBillItems);
 var subtotal=0;
 var grndtotal=0;
 var  perecnt=0;
function CustomerInvoice1() {
     var myInventoryList2 = JSON.parse(localStorage.getItem("myinventorylist2")) || [];
      var selectedIndex = SelectProduct.value;
      var selectedProduct = myInventoryList2[selectedIndex];
      var itemtotal = (selectedProduct.productPrice) * (selectedProduct.productQuantity)
        subtotal += itemtotal;
        perecnt=subtotal*18/100;
        grndtotal=subtotal+perecnt

      CustomerInvoice.innerHTML=`
       <div>
         <ul>
        <li>Subtotal:- <span style="margin-left: 370px;">₹${subtotal}</span></li>
        <li>GST(%):-<span style="margin-left: 370px;">18%</li>
         <li>Discount(%):-</li>
        </ul>
         <p><b>_________________________________________________________</b></p> <br>
         <p style="font-size: 24px;">
    <b>Grand Total:- <span style="margin-left: 150px;">₹${grndtotal}</span></b>
                                                                                </p><br>
         
       </div>
      `
   
}
AddToBill.addEventListener("click",CustomerInvoice1);
clearButton.addEventListener("click",function(){
     CustomerInvoice.innerHTML=`
     <ul>
        <li>Subtotal:- <span style="margin-left: 370px;">₹${"0"}</span></li>
        <li>GST(%):-<span style="margin-left: 370px;">0%</li>
         <li>Discount(%):-</li>
        </ul>
         <p><b>_________________________________________________________</b></p> <br>
         <p style="font-size: 24px;">
    <b>Grand Total:- <span style="margin-left: 150px;">₹${"0"}</span></b>
                                                                                </p><br>
         

     `
      ShowTableFirstdiv.innerHTML = "";
    localStorage.removeItem("myinventorylist2"); 
    myInventoryList2 = []; 
    
      
})

printbutton.addEventListener("click",function(){
     
    var printContents = document.getElementById("Customerinvoice").innerHTML;
    var originalContents = document.body.innerHTML;
    var printcontent2 =document.getElementById("showtableseconddiv").innerHTML
     var originalContent2= document.body.innerHTML;
    document.body.innerHTML = printContents;
    document.body.innerHTML=  printcontent2;
    
    window.print();
    
    
    document.body.innerHTML = originalContents;
      document.body.innerHTML=originalContent2;
})


showData();



  
 
 
      
    

             

  