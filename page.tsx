import "./home.css";

import Header from "../components/header/header";

import Image from "next/image";

import {
  Play,
  Info,
} from "lucide-react";

export default function Home() {
  return (
    <div className="container">

      <Header />

      {/* BANNER */}
      <section className="banner">

        <Image
          src="/interestelar.png"
          alt="Interstellar"
          fill
          className="banner-image"
        />

        <div className="overlay"></div>

        <div className="banner-content">

          <h1>INTERESTELLAR</h1>

          <p>
            Um grupo de astronautas atravessa um buraco de minhoca
            em busca de um novo planeta para salvar a humanidade.
          </p>

          <div className="buttons">

            <button className="watch-btn">
              <Play size={20} />
              Assistir
            </button>

            <button className="info-btn">
              <Info size={20} />
              Mais info
            </button>

          </div>
        </div>
      </section>

      {/* EM ALTA */}
      <section className="trending">

        <h2>EM ALTA AGORA</h2>

        <div className="movies-grid">

          <Image
            src="/got.jpg"
            alt="Game Of Thrones"
            width={500}
            height={250}
            className="movie-card"
          />

          <Image
            src="/joker.jpg"
            alt="Coringa"
            width={500}
            height={250}
            className="movie-card"
          />

          <Image
            src="/minions.webp"
            alt="Minions"
            width={500}
            height={250}
            className="movie-card"
          />
        </div>

        <br/>
        <br/>

        <div className="movies-grid">

          <Image
            src="/got.jpg"
            alt="Game Of Thrones"
            width={500}
            height={250}
            className="movie-card"
          />

          <Image
            src="/joker.jpg"
            alt="Coringa"
            width={500}
            height={250}
            className="movie-card"
          />

          <Image
            src="/minions.webp"
            alt="Minions"
            width={500}
            height={250}
            className="movie-card"
          />
        </div>
      </section>

      <footer
        style={{
          marginTop: '70px',
          borderTop: '1px solid #333',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <h3>CINEMAX</h3>

        <p
          style={{
            color: 'gray',
          }}
        >
          © 2026 CineMax. Todos os direitos reservados.
        </p>
      </footer>

    </div>
  );
}