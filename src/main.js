const URL = "https://chdeploy-production-b626.up.railway.app/students"

async function getStudent(){
  const studentsList = document.getElementById("studentsList")
  const response = await fetch(URL)
  const data = await response.json()
  studentsList.innerHTML = ""

  data.forEach(i => {
    const li = document.createElement("li")
    li.innerHTML = `
    <h1 class="text-lg text-[#f2d3ab] mt-[10px]">${i.id}. ${i.name} </h1>
    `
    studentsList.appendChild(li)})
}
getStudent()

async function postStudent() {
    const postInput = document.getElementById("postInput")

    if(!postInput.value.trim()){
        alert("Fill the Name field")
    } else {
      await fetch(URL, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name: postInput.value})
      })
      alert(`${postInput.value} was added`)
      postInput.value = ""
      getStudent()
    }
}

async function updateStudent() {
    const updateInput = document.getElementById("updateInput")
    const updateName = document.getElementById("updateName")
    
    if(!updateInput.value || !updateName.value.trim()){
        alert("Fill the ID and Name fields")
    } else {
        if(updateInput.value < 1 || updateInput.value.includes(",") || updateInput.value.includes(".")){
            alert("Use a valid value for ID")
        } else {
            const response = await fetch(URL)
            const data = await response.json()
            let studentID = data.find(i => i.id === Number(updateInput.value))
            console.log(updateInput.value)
            if(!studentID){
                alert("The ID you are trying to update doesn't exist")
            } else {
                let studentName = data.findIndex(i => i.id === studentID.id)
                alert(`${data[studentName].name} was updated`)
                await fetch(`${URL}/${studentID.id}`, {
                    method: "PUT",
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({name: updateName.value})
                })
                updateInput.value = ""
                updateName.value = ""
                getStudent()
            }
        }
    }
}

async function deleteStudent(){
    const deleteInput = document.getElementById("deleteInput")
    
    if(!deleteInput.value){
        alert("Fill the ID field")
    } else {
        const response = await fetch(URL)
        const data = await response.json()
        let studentID = data.find(i => i.id === Number(deleteInput.value))
        if(!studentID){
            alert("The ID you are trying to delete doesn't exist")
        } else {
            let studentName = data.findIndex(i => i.id === studentID.id)
            alert(`${data[studentName].name} was deleted`)
            await fetch(`${URL}/${studentID.id}`, {
                method: "DELETE",
            })
            deleteInput.value = ""
            getStudent()
        }
    }
}