import Card from '../Card/Card.jsx';
import './Main.css';

function Main() {
  return (
    <main className="main">
      <section className="hero">
        <h2>Welcome to My Portfolio</h2>
        <p>I build beautiful, fast, and accessible web applications.</p>
        <button className="hero__cta">View My Work</button>
      </section>

      <section className="about" id="about">
        <h3>About Me</h3>
        <p>
          I am a passionate Full Stack developer learning React. I love
          creating clean, component-driven UIs.
        </p>
      </section>
      <section className='services'>
        <h3 className="services"> Services</h3>
        <div className="card">
          <Card title= "Card 1" description= "this is the description for card 1" />
          <Card title= "Card 2" description= "this is the description for card 2" />
          <Card title= "Card 3" description= "this is the description for card 3" />
        </div>
      </section>
    </main>
  );
}

export default Main;
