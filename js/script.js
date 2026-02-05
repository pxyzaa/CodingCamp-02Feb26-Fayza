// Mengambil elemen HTML berdasarkan id
const form = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filter = document.getElementById("filter");

// Array untuk menyimpan daftar tugas
let todos = [];

// Event saat form disubmit (tombol Add ditekan)
form.addEventListener("submit", function (e) {
  // Mencegah reload halaman
  e.preventDefault();

  // Mengambil nilai dari input
  const task = taskInput.value.trim();
  const date = dateInput.value;

  // Validasi: jika kosong tampilkan alert
  if (task === "" || date === "") {
    alert("Please enter task and date!");
    return;
  }

  // Menambahkan tugas ke dalam array todos
  todos.push({ task, date });

  // Mengosongkan input setelah ditambahkan
  taskInput.value = "";
  dateInput.value = "";

  // Menampilkan ulang daftar tugas
  displayTodos();
});

// Event saat filter berubah
filter.addEventListener("change", displayTodos);

// Fungsi untuk menampilkan daftar tugas
function displayTodos() {
  // Mengosongkan tampilan list terlebih dahulu
  todoList.innerHTML = "";

  // Mendapatkan tanggal hari ini
  const today = new Date().toISOString().split("T")[0];

  // Default: tampilkan semua tugas
  let filtered = todos;

  // Filter: hanya tugas hari ini
  if (filter.value === "today") {
    filtered = todos.filter(t => t.date === today);
  }
  // Filter: tugas setelah hari ini
  else if (filter.value === "upcoming") {
    filtered = todos.filter(t => t.date > today);
  }

  // Loop setiap tugas yang sudah difilter
  filtered.forEach((todo, index) => {
    // Membuat elemen <li>
    const li = document.createElement("li");

    // Isi dari setiap item
    li.innerHTML = `
      <span>${todo.task} - ${todo.date}</span>
      <button class="delete-btn" onclick="deleteTodo(${index})">X</button>
    `;

    // Menambahkan ke dalam daftar
    todoList.appendChild(li);
  });
}

// Fungsi untuk menghapus tugas
function deleteTodo(index) {
  // Menghapus data dari array berdasarkan index
  todos.splice(index, 1);

  // Menampilkan ulang daftar setelah dihapus
  displayTodos();
}
