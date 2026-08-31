import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Card from './Card.jsx';
import Button from './Button/Button.jsx';
import Student from './Student.jsx';

function App() {

    return(
        <>
          <Header />
          <Card />
          <Student name="Bob" age={25} isStudent={true} />
          <Footer />
        </>
       
    );
}

export default App
