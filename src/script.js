
const starterBooks = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    priority: 'High',
    borrowed: false
  },
  {
    id: 2,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Software Engineering',
    priority: 'Medium',
    borrowed: true
  },
  {
    id: 3,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    priority: 'High',
    borrowed: false
  },
  {
    id: 4,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Personal Development',
    priority: 'Low',
    borrowed: false
  }
];

let books = [...starterBooks];

const rows = document.getElementById('bookRows');
const formWrap = document.getElementById('formWrap');
const bookForm = document.getElementById('bookForm');
const searchInput = document.getElementById('searchInput');
const priorityInput = document.getElementById('priorityInput');

// Display today's date
document.getElementById('today').textContent =
  '📅 ' + new Date().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

// Show Add Book form
document.getElementById('showFormBtn').addEventListener('click', () => {
  formWrap.classList.toggle('hidden');

  if (!formWrap.classList.contains('hidden')) {
    document.getElementById('titleInput').focus();
  }
});

// Cancel Add Book form
document.getElementById('cancelBtn').addEventListener('click', () => {
  bookForm.reset();
  formWrap.classList.add('hidden');
});

// Add a new book
bookForm.addEventListener('submit', event => {
  event.preventDefault();

  const title = document.getElementById('titleInput').value.trim();
  const author = document.getElementById('authorInput').value.trim();
  const category = document.getElementById('categoryInput').value.trim();
  const priority = priorityInput.value;

  // CR-03: Input Validation
  if (!title || !author || !category || !priority) {
    alert('Please fill in all fields.');
    return;
  }

  // Check whether the book already exists
  const duplicate = books.some(book =>
    book.title.toLowerCase() === title.toLowerCase() &&
    book.author.toLowerCase() === author.toLowerCase()
  );

  if (duplicate) {
    alert('This book already exists!');
    return;
  }

  // Add the new book with priority
  books.unshift({
    id: Date.now(),
    title,
    author,
    category,
    priority,
    borrowed: false
  });

  alert('Book added successfully!');

  bookForm.reset();
  formWrap.classList.add('hidden');
  renderBooks();
});

// Search books
searchInput.addEventListener('input', renderBooks);

// Display books
function renderBooks() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = books.filter(book =>
    `${book.title} ${book.author} ${book.category} ${book.priority}`
      .toLowerCase()
      .includes(query)
  );

  rows.innerHTML = '';

  filtered.forEach(book => {
    const tr = document.createElement('tr');

    // Book details
    const details = document.createElement('td');

    const title = document.createElement('div');
    title.className = 'book-name';
    title.textContent = book.title;

    const author = document.createElement('div');
    author.className = 'book-author';
    author.textContent = 'by ' + book.author;

    details.append(title, author);

    // Category
    const category = document.createElement('td');
    category.className = 'category';
    category.textContent = book.category;

    // CR-04: Priority
    const priorityCell = document.createElement('td');
    priorityCell.className = 'priority';

    const priorityBadge = document.createElement('span');
    priorityBadge.className = 'priority-' + book.priority.toLowerCase();
    priorityBadge.textContent = book.priority;

    priorityCell.append(priorityBadge);

    // Borrowing status
    const statusCell = document.createElement('td');

    const status = document.createElement('span');
    status.className = 'status ' +
      (book.borrowed ? 'borrowed' : 'available');

    status.textContent = book.borrowed ? 'Borrowed' : 'Available';

    statusCell.append(status);

    // Actions
    const actions = document.createElement('td');
    actions.className = 'action-cell';

    const borrowBtn = document.createElement('button');
    borrowBtn.className = 'action-btn';
    borrowBtn.textContent = book.borrowed ? 'Return' : 'Borrow';

    borrowBtn.addEventListener('click', () => {
      book.borrowed = !book.borrowed;
      renderBooks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'action-btn delete';
    deleteBtn.textContent = 'Remove';

    deleteBtn.addEventListener('click', () => {
      if (confirm(`Remove "${book.title}" from the collection?`)) {
        books = books.filter(item => item.id !== book.id);
        renderBooks();
      }
    });

    actions.append(borrowBtn, deleteBtn);

    // Add all columns to the row
    tr.append(
      details,
      category,
      priorityCell,
      statusCell,
      actions
    );

    rows.append(tr);
  });

  // Update dashboard statistics
  document.getElementById('totalCount').textContent = books.length;

  document.getElementById('availableCount').textContent =
    books.filter(book => !book.borrowed).length;

  document.getElementById('borrowedCount').textContent =
    books.filter(book => book.borrowed).length;

  // Update search result count
  document.getElementById('resultLabel').textContent =
    `${filtered.length} book${filtered.length === 1 ? '' : 's'}`;

  // Display empty state
  document.getElementById('emptyState').classList.toggle(
    'hidden',
    filtered.length !== 0
  );
}

// Initial book display
renderBooks();

// Feature: Book Search Filter (CR-01)
function searchBooks(query) {
  console.log('Searching for:', query);
}
