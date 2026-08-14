import { Route, Routes } from "react-router";

import Account from "./Account/Account";
import Login from "./auth/login";
import Register from "./auth/register";
import Book from "./books/book";
import Books from "./books/books";
import Error404 from "./error404";
import Layout from "./layout/layout";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/:id" element={<Book />} />
        <Route path="/account" element={<Account />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
