let addInputField = document.getElementById("addInputField");
let addBtn = document.getElementById("addBtn");
let ul = document.getElementById("ul");
let darkModeCheckBox = document.getElementById("darkModeCheckBox");

darkModeCheckBox.addEventListener("click",()=>{
  document.body.classList.toggle('dark');
})

addBtn.addEventListener("click",()=>{
  if(addInputField.value === ""){
    alert("Please Enter List")
    return
  }
  let li = document.createElement("li");
  li.textContent = addInputField.value;
  ul.appendChild(li);
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete"
  deleteBtn.classList.add('delete')
  li.appendChild(deleteBtn)

  deleteBtn.addEventListener("click", ()=>{
    li.remove()
  })
  addInputField.value = ""

li.addEventListener('dblclick',()=>{

  let input = document.createElement('input');
  input.type = 'text';
  input.value = li.firstChild.textContent;
  
  li.firstChild.replaceWith(input);
  input.focus();


  input.addEventListener('blur', ()=>{
    let newText = input.value;
    input.firstChild.replaceWith(newText);
  })

})
  

});

