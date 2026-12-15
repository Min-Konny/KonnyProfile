import { Icon, Socials } from "./UI.jsx";
export function Contact() {
  return (
    <section id="contact">
      <Icon name="brand" size={62} />
      <h2>See you in VRChat</h2>
      <p>
        ワールド巡りも、対戦ゲームも。
        <br />
        趣味が合いそうなら、ぜひ一緒に遊びましょう！
      </p>
      <Socials full />
      <small>Xで相互フォローの方はフレンド申請歓迎です。</small>
      <footer>
        © 2026 Konny
        <a href="#hero">
          Back to top <Icon name="arrow" size={16} />
        </a>
      </footer>
    </section>
  );
}
