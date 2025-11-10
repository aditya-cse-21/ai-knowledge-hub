import { Routes, Route, Navigate } from 'react-router-dom'
import Protected from './components/Protected.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ArticleView from './pages/ArticleView.jsx'
import NewArticle from './pages/NewArticle.jsx'
import EditArticle from './pages/EditArticle.jsx'

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route element={<Protected />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/articles/new" element={<NewArticle />} />
      <Route path="/articles/:id" element={<ArticleView />} />
      <Route path="/articles/:id/edit" element={<EditArticle />} />
    </Route>

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

export default AppRoutes

