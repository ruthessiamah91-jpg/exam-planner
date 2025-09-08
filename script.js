document.getElementById("add-exam").addEventListener("click", function () {
    const exam = prompt("Enter exam name:");
    if (exam) {
      const li = document.createElement("li");
      li.textContent = exam;
      document.body.appendChild(li);
  
      // Make it clickable to delete
      li.addEventListener("click", function () {
        li.remove();
      });
    }
  });
  

