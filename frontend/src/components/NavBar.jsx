import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Navbar, Container } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const NavBar = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  return (
    <Box>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6">HealthCare Portal</Typography>
          <Navbar bg="transparent" variant="dark">
            <Container>
              <Navbar.Text className="text-white me-3">{user ? `Hi, ${user.fullName}` : 'Guest'}</Navbar.Text>
              {user && (
                <Button color="inherit" onClick={() => dispatch(logout())}>
                  Logout
                </Button>
              )}
            </Container>
          </Navbar>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default NavBar;
