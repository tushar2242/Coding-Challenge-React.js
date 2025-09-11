// App.jsx
import { Routes, Route } from 'react-router-dom'
import HomeWrapper from './component/wrapper/HomeWrapper'
import HomePage from './pages/home'
import DetailPage from './pages/details'
import FavoritesPage from './pages/favrouite'
import BooksPage from './pages/books';
import './styles/home.scss';
import ContactPage from './pages/contact'


function App() {
  return (
    <HomeWrapper>
      <Routes>


        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/book/:id" element={<DetailPage />} />
        <Route path="/favrouite" element={<FavoritesPage />} />
      </Routes>
    </HomeWrapper >
  )
}

export default App




