function Footer() {

  return (

    <footer className="footer">

      <h3>
        Mahdia Turkmani
      </h3>

      <div className="social-links">

        <a href="#">
          GitHub
        </a>

        <a href="#">
          LinkedIn
        </a>

        <a href="#">
          Instagram
        </a>

      </div>

      <p>

        © {
          new Date().getFullYear()
        }

        {" "}
        Mahdia Turkmani

      </p>

    </footer>

  );
}

export default Footer;