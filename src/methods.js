const postMethod = document.getElementById("post")
const updateMethod = document.getElementById("update")
const deleteMethod = document.getElementById("delete")

function methods(methodNumber){
    if(methodNumber === 1){
        postMethod.style.display = "flex"
        updateMethod.style.display = "none"
        deleteMethod.style.display = "none"
    } else if(methodNumber === 2){
        postMethod.style.display = "none"
        updateMethod.style.display = "flex"
        deleteMethod.style.display = "none"
    } else {
        postMethod.style.display = "none"
        updateMethod.style.display = "none"
        deleteMethod.style.display = "flex"
    }
}
methods(1)

document.addEventListener("keydown", (event) => {
  if(event.key === "Enter"){
    if(postMethod.style.display === "flex"){
      postStudent()
    } else if (updateMethod.style.display === "flex"){
      updateStudent()
    } else if (deleteMethod.style.display === "flex"){
      deleteStudent()
    }
  }
})