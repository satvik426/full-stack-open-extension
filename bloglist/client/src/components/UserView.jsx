import { useEffect } from 'react'
import {
  List,
  ListItem,
  ListItemText,
  Link as MuiLink,
  Paper,
  Typography,
} from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import useUserStore from '../stores/userStore'
import NotFound from './NotFound'

const UserView = () => {
  const { id } = useParams()
  const users = useUserStore((state) => state.users)
  const usersLoaded = useUserStore((state) => state.usersLoaded)
  const fetchUsers = useUserStore((state) => state.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const targetUser = users.find((u) => u.id === id)

  if (!usersLoaded && !targetUser) {
    return null
  }

  if (!targetUser) {
    return <NotFound />
  }

  const userBlogs = targetUser.blogs || []

  return (
    <Paper sx={{ mt: 3, p: 3 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        {targetUser.name || targetUser.username}
      </Typography>
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        added blogs
      </Typography>
      {userBlogs.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No blogs added yet.
        </Typography>
      ) : (
        <List>
          {userBlogs.map((blog) => (
            <ListItem key={blog.id} divider>
              <ListItemText
                primary={
                  <MuiLink
                    component={Link}
                    to={`/blogs/${blog.id}`}
                    underline="hover"
                  >
                    {blog.title}
                  </MuiLink>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  )
}

export default UserView
