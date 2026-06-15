/** Responsive top navigation bar with a live "watch later" count. */
import { Badge, Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

import { useFavorites } from '../hooks/useFavorites'

export default function AppNavbar() {
  const { count } = useFavorites()

  return (
    <Navbar
      expand="md"
      variant="dark"
      sticky="top"
      collapseOnSelect
      className="app-navbar border-bottom border-secondary"
    >
      <Container>
        <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-5">
          <span aria-hidden="true">🎬 </span>
          <span className="text-gradient">Movie Explorer</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>
              Movies
            </Nav.Link>
            <Nav.Link as={NavLink} to="/people">
              People
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/favorites"
              className="d-flex align-items-center gap-1"
            >
              Watch Later
              {count > 0 && (
                <Badge bg="danger" pill aria-label={`${count} saved`}>
                  {count}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
