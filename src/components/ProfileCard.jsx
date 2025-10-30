import SocialButton from "./SocialButton";
import avatar from "../assets/avatar.jpeg";

export default function ProfileCard() {
  return (
    <article
      className="
        w-full max-w-sm rounded-2xl bg-card p-6 shadow-card
        sm:max-w-md sm:p-8
        focus-within:ring-1 focus-within:ring-white/10
      "
      aria-labelledby="profile-title"
    >
      <header className="flex flex-col items-center text-center">
        <img
          src={avatar}
          alt="Foto de Jessica Randall"
          className="h-20 w-20 rounded-full object-cover ring-2 ring-white/10 shadow-lg shadow-black/40"
        />

        <h1
          id="profile-title"
          className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
        >
          Jessica Randall
        </h1>

        <p className="mt-1 text-sm font-semibold text-accent sm:text-base">
          London, United Kingdom
        </p>

        <p className="mt-4 text-sm text-textMuted sm:text-[15px]">
          "Front-end developer and avid reader."
        </p>
      </header>

      <nav className="mt-6 sm:mt-8" aria-label="Perfis sociais">
        <ul className="space-y-3">
          <li>
            <SocialButton variant="accent" href="#">
              GitHub
            </SocialButton>
          </li>
          <li>
            <SocialButton href="#">Frontend Mentor</SocialButton>
          </li>
          <li>
            <SocialButton href="#">LinkedIn</SocialButton>
          </li>
          <li>
            <SocialButton href="#">Twitter</SocialButton>
          </li>
          <li>
            <SocialButton href="#">Instagram</SocialButton>
          </li>
        </ul>
      </nav>
    </article>
  );
}
