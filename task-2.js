// task:2


const books = [
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { title: "Atomic Habits", author: "James Clear", year: 2018 },
  { title: "The Pragmatic Programmer", author: "Andrew Hunt", year: 1999 }
];


function getBookTitles(bookArray) {
  return bookArray.map(book => book.title);
}

const result = getBookTitles(books);
console.log(result);