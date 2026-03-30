import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Badge from 'react-bootstrap/Badge';
import './Header.css';

function Header({ totalTaches, totalNonFinies }) {
    return (
        <Navbar className="header-navbar" variant="dark">
            <Container>
                <Navbar.Brand className="header-brand">
                    ✓ To-do-List
                </Navbar.Brand>
                <Navbar.Collapse className="justify-content-end">
                    <Navbar.Text className="header-text">
                        Tâches en cours : {' '}
                        <Badge bg="danger">{totalNonFinies}</Badge>
                    </Navbar.Text>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Header;