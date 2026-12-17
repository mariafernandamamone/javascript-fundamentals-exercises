const searchInput = document.getElementById("searchInput");
const searchList = document.getElementById("searchList");

const list = ['Dog', 'Cat', 'Fish', 'Bird', 'Rabbit', 'Turtle'];

function renderList(items) {
  searchList.innerHTML = '';

  if (items.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No results found';
    li.classList.add('list-item', 'no-results');
    searchList.appendChild(li);
    return;
  }

  items.forEach(item => {
    const li = document.createElement('li');
    li.classList.add('list-item');
    li.textContent = item;
    searchList.appendChild(li);
  });
}

function filterItems() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = list.filter(item => item.toLowerCase().includes(query));
  renderList(filtered);
}

renderList(list);

searchInput.addEventListener('input', filterItems);
