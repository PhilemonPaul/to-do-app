//Create Feature
let createField=document.getElementById("create-field")

function itemTemplate(){
    return `<li class="list-group-item list-group-item-action d-flex align-items-center justify-content-between">
        <span class="item-text">${item.text}</span>
        <div>
          <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1">Edit</button>
          <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">Delete</button>
        </div>
      </li>`
}
document.getElementById("create-form").addEventListener("submit",(e)=>
{
    e.preventDefault()
    axios.post('/create-item',{text:createField.value}).then(()=>{
        document.getElementById("item-list").insertAdjacentHTML("beforeend",itemTemplate())
}).catch(
            function(){
                console.log("Try again later")
            }
        )
})


document.addEventListener("click",function(e){
    //Delete feature
    if(e.target.classList.contains("delete-me")){
        if(confirm("Do you want to delete this item?")){
            axios.post('/delete-item',{id:e.target.getAttribute("data-id")}).then(
            e.target.parentElement.parentElement.remove()
        ).catch(
            function(){
                console.log("Try again later")
            }
        )
        }
    }

    //Update Feature
    if(e.target.classList.contains("edit-me")){
        let userInput=prompt("Enter your desired new text",e.target.parentElement.parentElement.querySelector(".item-text").innerHTML)
        if(userInput){
            axios.post('/update-item',{text:userInput,id:e.target.getAttribute("data-id")}).then(
            e.target.parentElement.parentElement.querySelector(".item-text").innerHTML=userInput
        ).catch(
            function(){
                console.log("Try again later")
            }
        )
        }
    }
})