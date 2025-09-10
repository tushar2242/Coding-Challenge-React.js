// App.jsx
import { Routes, Route } from 'react-router-dom'
import HomePage from './home'
import BookDetail from './component/BookDetail'
import HomeWrapper from './component/wrapper/HomeWrapper'


function App() {
  return (
    <HomeWrapper>
      <Routes>


        <Route path="/" element={<HomePage />} />
        <Route path="/book/:id" element={<BookDetail />} />
      </Routes>
    </HomeWrapper >
  )
}

export default App




