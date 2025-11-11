let input = document.querySelector("input")
let Add = document.querySelector("button")
let Item = document.querySelector("ul")
let total = document.querySelector(".stat-number")   // total count element
let active = document.querySelector(".Active")      // active task element
let complete = document.querySelector(".Completed") // completed task element
let completedtask = 0
let activetask = 0
let totaltask = 0
let todos = []

function getItem(){
    let data  = JSON.parse(localStorage.getItem("Todo"))
    todos = data ? data : []

    let savedTotal = JSON.parse(localStorage.getItem("total"))
    totaltask = savedTotal ? savedTotal : 0

    let saveactive = JSON.parse(localStorage.getItem("active"))
    activetask = saveactive ? saveactive : 0

    let savecompleted = JSON.parse(localStorage.getItem("completed"))
    completedtask = savecompleted? savecompleted:0

    rendeitem()
}

function save(){
    localStorage.setItem("Todo", JSON.stringify(todos))
    localStorage.setItem("total", JSON.stringify(totaltask))
    localStorage.setItem("active", JSON.stringify(activetask))
    localStorage.setItem("completed", JSON.stringify(completedtask))
}

function rendeitem(){
    Item.innerText = ""
    total.innerText = totaltask
    active.innerText = activetask
    complete.innerText = completedtask


    todos.forEach((kam,idx)=>{
        let li = document.createElement("li")
        li.innerText = kam
        li.className = "lists"
        let Delbtn = document.createElement("button")
        Delbtn.innerText = "x"
        Delbtn.className = "Del"
        Item.append(li)
        Item.append(Delbtn)
        Delbtn.addEventListener("click", ()=>{

          completedtask += 1
          activetask -= 1
    // if (activetask > 0) {
    //     activetask -= 1
    // }

    todos.splice(idx, 1)
    if (todos.length === 0){
        totaltask = 0
        activetask = 0
        completedtask = 0
    }

    rendeitem()
})

    })
    save()
    input.value = ""
}

Add.addEventListener("click",()=>{
    if(input.value.length === 0){
        return
    }
    activetask += 1
    totaltask += 1
    todos.push(input.value)
    rendeitem()
})

getItem()


input.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        Add.click()
    }
})