document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('usertask');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskListContainer = document.getElementById('task-list');

    // Function to add a task
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === '') {
            alert('Please enter a task!');
            return;
        }

        // Create the task item element
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        
        const label = document.createElement('label');
        label.textContent = taskText;

        const taskActions = document.createElement('div');
        taskActions.className = 'task-actions';

        const editButton = document.createElement('button');
        editButton.className = 'edit-btn';
        editButton.innerHTML = '<i class="fas fa-pencil-alt"></i>'; // Edit Icon

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.innerHTML = '<i class="fas fa-trash"></i>'; // Delete Icon

        taskActions.appendChild(editButton);
        taskActions.appendChild(deleteButton);

        taskItem.appendChild(label);
        taskItem.appendChild(taskActions);

        // Add to the list
        taskListContainer.prepend(taskItem);

        // Clear the input field and focus it
        taskInput.value = '';
        taskInput.focus();
    }

    // Function to handle clicks within the task list (for delete, edit, and save)
    function handleTaskListClick(event) {
        const button = event.target.closest('button');
        if (!button) return; // Exit if the click wasn't on a button

        const taskItem = button.closest('.task-item');

        // --- Handle Delete ---
        if (button.classList.contains('delete-btn')) {
            taskItem.classList.add('removing');
            taskItem.addEventListener('transitionend', () => {
                taskItem.remove();
            });
        }

        // --- Handle Edit ---
        else if (button.classList.contains('edit-btn')) {
            const label = taskItem.querySelector('label');
            const currentText = label.textContent;

            // Create an input field for editing
            const inputField = document.createElement('input');
            inputField.type = 'text';
            inputField.value = currentText;
            
            // Replace label with the input field
            taskItem.replaceChild(inputField, label);
            inputField.focus();
            inputField.select();

            // Change the edit button to a save button
            button.innerHTML = '<i class="fas fa-save"></i>';
            button.classList.remove('edit-btn');
            button.classList.add('save-btn');
            taskItem.classList.add('editing');
        }

        // --- Handle Save ---
        else if (button.classList.contains('save-btn')) {
            const inputField = taskItem.querySelector('input[type="text"]');
            const newText = inputField.value.trim();

            if (newText === '') {
                alert('Task cannot be empty!');
                inputField.focus();
                return;
            }

            // Create a new label with the updated text
            const newLabel = document.createElement('label');
            newLabel.textContent = newText;

            // Replace the input field with the new label
            taskItem.replaceChild(newLabel, inputField);

            // Change the save button back to an edit button
            button.innerHTML = '<i class="fas fa-pencil-alt"></i>';
            button.classList.remove('save-btn');
            button.classList.add('edit-btn');
            taskItem.classList.remove('editing');
        }
    }

    // Event Listeners
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (event) => event.key === 'Enter' && addTask());
    taskListContainer.addEventListener('click', handleTaskListClick);
});