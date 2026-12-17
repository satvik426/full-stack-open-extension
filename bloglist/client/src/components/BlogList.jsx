import {
  List,
  ListItem,
  ListItemText,
  Link as MuiLink,
  Paper,
  Typography,
} from '@mui/material'
import { Link } from 'react-router-dom'
import useBlogStore from '../stores/blogStore'

const BlogList = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  return (
    <Paper sx={{ mt: 3, p: 2 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 1, px: 1 }}>
        Blogs
      </Typography>
      <List>
        {sortedBlogs.map((blog) => (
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
              secondary={`${blog.author || 'Unknown author'} (${blog.likes} likes)`}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default BlogList
