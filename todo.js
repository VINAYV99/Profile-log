// let myform=document.getElementById("myform")
// let textarea=document.getElementById("textarea")
// let list=document.getElementById("list")



// let tasks=JSON.parse(localStorage.getItem("tasks")) || []


// myform.addEventListener("submit",(e)=>{
//     e.preventDefault()

//     let data=new FormData(myform)
//     let text=data.get("text")

//     if(!text.trim()) return

//     tasks.push(text)

//     localStorage.setItem("tasks",JSON.stringify(tasks))

//     textarea.value=""

//     render()

// })




// function render(){
//     list.innerHTML=""

//   tasks.map((task,index)=> {
//     let item = document.createElement("div");
//         item.style = "display:flex; gap:10px; margin:5px 0; align-items:center;";

//         let text = document.createElement("span");
//         text.textContent = task;

//         let box=document.createElement("input")
//         box.type="checkbox"
//         box.checked=task.done


//         //delete functionality
//         let delbtn=document.createElement("button")
//         delbtn.textContent="Delete"

//         delbtn.addEventListener("click" ,()=>{

        
//               // removes temporarily
//             //item.remove()

//             tasks.splice(index,1)
//             localStorage.setItem("tasks",JSON.stringify(tasks))
//             render()

//         })


//         //update functionality   
//         let updatebtn=document.createElement("button")
//         updatebtn.textContent="Update"

//         updatebtn.addEventListener("click",()=>{
//             let newtext=prompt("edit task:",task)


//              if (newtext && newtext.trim()) {
//                 tasks[index] = newtext;
//                 localStorage.setItem("tasks", JSON.stringify(tasks));
//                 render();
//             }


//            });
           
//              item.appendChild(text);
//              item.appendChild(delbtn);
//              item.appendChild(updatebtn);

//              list.appendChild(item);
//         })
//     }

//     render()


let myform=document.querySelector("#myform")
//console.log(myform)
let list=document.getElementById("list")

let error=document.getElementById("error")

let empdata=JSON.parse(localStorage.getItem("employee")) || []


if(!Array.isArray(empdata)){
    empdata=[]
}

let showbtn=document.getElementById("show")

let isshow=true

showbtn.addEventListener("click",()=>{

    isshow=!isshow

if(!isshow){
    list.style.display="none"
    showbtn.textContent="showdetails"
}

 else {
        list.style.display = "table-row-group";
        showbtn.textContent = "Hide details";
        render();
    }
})

myform.addEventListener("submit",(e)=>{
    e.preventDefault()


    let data=new FormData(myform)

const employee={
     name:data.get("name"),
      role:data.get("role"),
      exp:data.get("exp"),
    sal:data.get("sal"),
    email:data.get("email")
}



if(
    !employee.name.trim() ||
    !employee.role.trim() ||
    !employee.exp.trim() ||
    !employee.sal.trim()  ||
    !employee.sal.trim()

){
    console.log(error.textContent="Enter valid details");
    return; // stop execution
}

empdata.push(employee)


localStorage.setItem("employee",JSON.stringify(empdata))


render()

})


function render(){

    list.innerHTML=""

    if(!isshow) return

    empdata.forEach((emp,index)=>{

       let row=document.createElement("tr")

        row.innerHTML=`
        <td>${index+1}</td>
        <td> ${emp.name}</td>
         <td> ${emp.role}</td>
          <td> ${emp.exp}</td>
           <td> ${emp.sal}</td>
            <td> ${emp.email}</td>
        `
        
     

//update functionality
        let actiontd=document.createElement("td")
           let editbtn=document.createElement("button")
        editbtn.textContent="edit"
        editbtn.style.backgroundColor="orange"

        editbtn.addEventListener("click", () => {
            document.getElementById("name").value = emp.name;
            document.getElementById("role").value = emp.role;
            document.getElementById("exp").value = emp.exp;
            document.getElementById("sal").value = emp.sal;
            document.getElementById("email").value = emp.email;

            empdata.splice(index, 1);
            localStorage.setItem("employee", JSON.stringify(empdata));
            render();
        });



// delete functionalty
        let delbtn=document.createElement("button")
        delbtn.textContent="delete"
        delbtn.style.backgroundColor="red"
        

        delbtn.addEventListener("click",()=>{
            empdata.splice(index,1)
            localStorage.setItem("employee",JSON.stringify(empdata))
            render()
        })
        

       
       actiontd.appendChild(editbtn)
       actiontd.appendChild(delbtn)

       row.appendChild(actiontd)

       list.appendChild(row) 
    
    
    })
}

render()
  


