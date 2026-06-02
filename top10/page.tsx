import "./top10.css";
import Image from "next/image";
import {
  TrendingUp,
  Star
} from "lucide-react";

import Header from "@/components/header/header";

export default function Top10Page() {
  return (
    <div className="container">

      <Header />


      {/* TITULO */}
      <div className="title-section">
        <div className="title-row">
          <TrendingUp color="red" size={80} />
          <h1>TOP 10</h1>
        </div>

        <p>Os filmes mais assistidos agora</p>
      </div>

      {/* LISTA */}
      <div className="movies">

        {/* FILME 1 */}
        <div className="movie-card">
          <h2 className="rank">1</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 2 */}
        <div className="movie-card">
          <h2 className="rank">2</h2>

          <Image
            src="/avatar.jpg"
            alt="Avatar"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>AVATAR</h3>
            <p>
              Um mundo alienígena onde natureza e humanidade entram em conflito
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.2</span>
            </div>
          </div>
        </div>

        {/* FILME 3 */}
        <div className="movie-card">
          <h2 className="rank">3</h2>

          <Image
            src="/vingadores.jpg"
            alt="Vingadores"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>VINGADORES: ULTIMATO</h3>
            <p>
              A batalha final que define o destino do universo
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.0</span>
            </div>
          </div>
        </div>

        {/* FILME 4 */}
        <div className="movie-card">
          <h2 className="rank">4</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 5 */}
        <div className="movie-card">
          <h2 className="rank">5</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 6 */}
        <div className="movie-card">
          <h2 className="rank">6</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 7 */}
        <div className="movie-card">
          <h2 className="rank">7</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 8 */}
        <div className="movie-card">
          <h2 className="rank">8</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 9 */}
        <div className="movie-card">
          <h2 className="rank">9</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

        {/* FILME 10 */}
        <div className="movie-card">
          <h2 className="rank">10</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.5</span>
            </div>
          </div>
        </div>

      </div>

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