import { Route, Routes } from "react-router-dom";
import { BlogPage, ContactPage, HomePage, ShopPage } from "./pages";
import { Footer, Header } from "./components";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ShopPage />} path="/shop" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<BlogPage />} path="/blog" />
        <Route element={<HomePage />} path="/" />
        <Route element={<HomePage />} path="/" />
        <Route element={<HomePage />} path="/" />
        <Route element={<HomePage />} path="/" />
        <Route element={<HomePage />} path="/" />
        <Route element={<HomePage />} path="/" />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
