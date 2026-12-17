import { useEffect } from 'react'
import { Container } from '@mui/material'
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import ErrorBoundary from './components/ErrorBoundary'
import LoginForm from './components/LoginForm'
import Navbar from './components/Navbar'
import NotFound from './components/NotFound'
import Notification from './components/Notification'
import UserView from './components/UserView'
import UsersView from './components/UsersView'
import useBlogStore from './stores/blogStore'
import useUserStore from './stores/userStore'

const AppContent = () => {
  const user = useUserStore((state) => state.user)
  const initUser = useUserStore((state) => state.initUser)
  const fetchBlogs = useBlogStore((state) => state.fetchBlogs)

  useEffect(() => {
    initUser()
    fetchBlogs()
  }, [initUser, fetchBlogs])

  return (
    <Container maxWidth="md" sx={{ pb: 6 }}>
      <Navbar />
      <Notification />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route
            path="/login"
            element={user ? <Navigate replace to="/" /> : <LoginForm />}
          />
          <Route
            path="/create"
            element={user ? <BlogForm /> : <Navigate replace to="/login" />}
          />
          <Route path="/blogs/:id" element={<BlogView />} />
          <Route path="/users" element={<UsersView />} />
          <Route path="/users/:id" element={<UserView />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
