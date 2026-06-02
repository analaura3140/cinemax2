import { Bebas_Neue, Belanosima } from 'next/font/google';
import Image from 'next/image';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
});

const belanosima = Belanosima({
  weight: '400',
  subsets: ['latin'],
});

export default function Cadastro() {
  return (
    <main className="page">
      <div className="card">
        <Image
          src="/logoCinemax.png"
          alt="Logo Cinemax"
          width={80}
          height={80}
          className="logoCinemax"
        />
        <h1 className={bebasNeue.className}>CRIAR CONTA</h1>
        <h3 className={belanosima.className}>Junte-se a melhor plataforma de streaming</h3>

        <form className="signupForm">
          <label className={belanosima.className}>
            Nome Completo
            <input className={belanosima.className}type="text" placeholder="Seu nome" />
          </label>

          <label className={belanosima.className}>
            Email
            <input className={belanosima.className} type="email" placeholder="seu@email.com" />
          </label>

          <label className={belanosima.className}>
            Senha
            <input className={belanosima.className} type="password" placeholder="Digite uma senha forte" />
          </label>

          <label className={belanosima.className}>
            Confirme sua senha
            <input className={belanosima.className} type="password" placeholder="Confirme sua senha" />
          </label>

          <label className="checkboxLabel">
            <input className={belanosima.className} type="checkbox" />
            Eu concordo com os Termos de Uso e Políticas de Privacidade
          </label>

          <button type="submit">Criar Conta</button>

          <p className="loginText">
            Já tem uma conta? <a href="#">Faça Login</a>
          </p>
        </form>
      </div>
    </main>
  );
}