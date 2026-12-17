const itemInput = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');
const itemList = document.getElementById('itemList');

function addItem() {
  const text = itemInput.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  li.classList.add('list-item');
  li.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Remove';
  deleteBtn.classList.add('btn-delete');

  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(deleteBtn);
  itemList.appendChild(li);

  itemInput.value = '';
  itemInput.focus();
}

addBtn.addEventListener('click', addItem);

itemInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addItem();
  }
});