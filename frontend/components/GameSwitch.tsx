// Minecraft switch by csozi: https://uiverse.io/csozidev/weak-cheetah-44
export default function GameSwitch({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <span className="mc">
      <input type="checkbox" role="switch" aria-label="Game mode" autoComplete="off" checked={on} onChange={e => onChange(e.target.checked)} />
      <span className="slider" />
      <img className="off" src="/img/game-off.jpg" alt="" />
      <img className="on" src="/img/game-on.jpg" alt="" />
    </span>
  );
}
