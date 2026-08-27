// Dataset inicial
const books = [
  { title: "El Quijote", pages: 863, year: 1605, read: true },
  { title: "Clean Code", pages: 464, year: 2008, read: false },
  { title: "Fahrenheit 451", pages: 256, year: 1953, read: true },
  { title: "El Hobbit", pages: 310, year: 1937, read: false },
];


// ==========================================
// 1. PENDIENTES VS LEÍDOS
// ==========================================

// Libros que ya fueron leídos
const readBooks = books.filter((book) => book.read);

// Libros que están pendientes
const pendingBooks = books.filter((book) => !book.read);

console.log("========== 1. PENDIENTES VS LEÍDOS ==========");

console.log(`Libros leídos: ${readBooks.length}`);
console.log(`Libros pendientes: ${pendingBooks.length}`);

console.log("Libros leídos:");
console.log(readBooks);

console.log("Libros pendientes:");
console.log(pendingBooks);


// ==========================================
// 2. FORMATO
// map + destructuring
// ==========================================

const formattedBooks = books.map(({ title, year, pages }) => {
  return `${title} (${year}) — ${pages} págs`;
});

console.log("\n========== 2. FORMATO ==========");

formattedBooks.forEach((book) => {
  console.log(book);
});


// ==========================================
// 3. TOTALES
// reduce
// ==========================================

// Total de páginas de los libros que ya fueron leídos
const totalReadPages = readBooks.reduce((total, book) => {
  return total + book.pages;
}, 0);

// Total de páginas de todos los libros
const totalPages = books.reduce((total, book) => {
  return total + book.pages;
}, 0);

// Promedio de páginas por libro
const averagePages = totalPages / books.length;

console.log("\n========== 3. TOTALES ==========");

console.log(`Total de páginas leídas: ${totalReadPages}`);
console.log(`Promedio de páginas por libro: ${averagePages.toFixed(1)}`);


// ==========================================
// 4. INMUTABILIDAD
// map + spread
// ==========================================

// Creamos un nuevo arreglo.
// NO modificamos el arreglo original.

const updatedBooks = books.map((book) => {
  if (book.title === "Clean Code") {
    return {
      ...book,
      read: true,
    };
  }

  return book;
});

console.log("\n========== 4. INMUTABILIDAD ==========");

console.log("Arreglo original:");
console.log(books);

console.log("Nueva copia:");
console.log(updatedBooks);

// Comprobamos que el original sigue teniendo
// Clean Code como no leído.

console.log("\nComprobación:");

console.log(
  `Clean Code en el arreglo original: ${books[1].read}`
);

console.log(
  `Clean Code en la nueva copia: ${updatedBooks[1].read}`
);


// ==========================================
// 5. CLOSURE
// ==========================================

const makeReadingTracker = () => {
  // Variable privada que será recordada por las funciones
  let total = 0;

  // Función para agregar páginas
  const add = (pages) => {
    total += pages;
  };

  // Función para obtener el total
  const getTotal = () => {
    return total;
  };

  // Retornamos las funciones
  return {
    add: add,
    total: getTotal,
  };
};


// Creamos un tracker
const tracker = makeReadingTracker();

// Primera sesión de lectura
tracker.add(50);

// Segunda sesión de lectura
tracker.add(75);

console.log("\n========== 5. CLOSURE ==========");

console.log(`Páginas de las sesiones: ${tracker.total()}`);


// ==========================================
// FIN
// ==========================================

console.log('\n========== FIN DE LA ACTIVIDAD ==========');

