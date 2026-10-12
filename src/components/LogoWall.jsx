import Flag from './Flag';

// The Works wall: one box per project, a Paper mark on the dark ground. Client names and
// fields are never written out — the marks speak. Each box carries two captions pinned
// inside it: bottom-left the country flag(s) the client works from, bottom-right what the
// studio made.
//
// `tone` is the artwork's own brightness: "dark" image → light captions, "light" image →
// dark captions. `hidden: true` keeps a project off the wall (data + artwork stay in the repo).
// Order is the studio's; two more projects are still to come (15 = five full rows of 3).
const PROJECTS = [
  { n: '01', flags: 'TR UK', right: 'Çatı Marka Kimliği' },
  { n: '02', flags: 'TR UK', right: 'Alt Marka Kimliği' },
  { n: '03', flags: 'TR UK', right: 'Alt Marka Kimliği' },
  { n: '04', flags: 'TR', right: 'Özel Tipografi' },
  { n: '05', flags: 'TR', right: 'Marka Kimliği' },
  { n: '06', flags: 'TR IE', right: 'Marka Kimliği' },
  { n: '07', flags: 'TR', right: 'Monogram & Marka Kimliği' },
  { n: '08', flags: 'TR', right: 'Özel Tipografi' },
  { n: '09', flags: 'UK', right: 'Özel Tipografi' },
  { n: '10', flags: 'DE', right: 'İllüstrasyon & Marka Kimliği' },
  { n: '11', flags: 'TR', right: 'Çatı Marka Kimliği' },
  { n: '12', flags: 'MT', right: 'Marka Kimliği' },
  { n: '13', flags: 'TR', right: 'Amblem & Marka Kimliği' },
].map((p) => ({ tone: 'dark', lang: 'tr', ...p }));

export default function LogoWall() {
  return (
    <ul className="logowall" aria-label="Seçilmiş işler">
      {PROJECTS.filter((p) => !p.hidden).map((p) => (
        <li key={p.n} className={`logowall__cell logowall__cell--${p.tone}`} data-reveal>
          <span className="logowall__slot">
            <img className="logowall__img" src={`/images/works/${p.n}.svg`} alt="" width="1080" height="1080" loading="lazy" decoding="async" draggable="false" />
          </span>
          <span className="logowall__flags">
            {p.flags.split(' ').map((c) => <Flag key={c} code={c} />)}
          </span>
          <span className="logowall__cap logowall__cap--right" lang={p.lang}>{p.right}</span>
        </li>
      ))}
    </ul>
  );
}
