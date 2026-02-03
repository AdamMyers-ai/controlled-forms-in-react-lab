import { useState } from "react";

function Bookshelf() {
  const [books, setBooks] = useState([
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
    { title: "The Odyssey", author: "Homer" },
    { title: "The Metamorphosis", author: "Franz Kafka" },
    { title: "1984", author: "George Orwell" },
  ]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setNewBook((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setBooks((prevBooks) => [...prevBooks, newBook]);

    setNewBook({ title: "", author: "" });
  };

  return (
    <>
      <div className="bookshelfDiv">
        <div className="formDiv">
          <h3>Add a Book</h3>

          <form onSubmit={handleSubmit}>
            <label>
              Title:
              <input
                name="title"
                value={newBook.title}
                onChange={handleInputChange}
                required
              />
            </label>

            <label>
              Author:
              <input
                name="author"
                value={newBook.author}
                onChange={handleInputChange}
                required
              />
            </label>

            <button type="submit">Add Book</button>
          </form>
        </div>

        <div className="bookCardsDiv">
          {books.map((book, index) => (
            <div key={index} className="bookCard">
              <p>
                <strong>Title: </strong>
                {book.title}
              </p>
              <p>
                <strong>Author: </strong> {book.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Bookshelf;
