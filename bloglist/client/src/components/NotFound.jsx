import { Button, Paper, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <Paper sx={{ mt: 3, p: 3 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        The page you requested could not be found.
      </Typography>
      <Button variant="contained" component={Link} to="/">
        Back to blogs
      </Button>
    </Paper>
  )
}

export default NotFound
