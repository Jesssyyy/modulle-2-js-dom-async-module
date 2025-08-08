// Get all list items with the class 'task'
const tasks = document.querySelectorAll(".task");

// Loop through each task item
tasks.forEach((task) => {
    // Add a click event listener to each task
    task.onclick = function () {
        // Toggle the 'completed' class on the clicked task
        this.classList.toggle("completed");
    };
});