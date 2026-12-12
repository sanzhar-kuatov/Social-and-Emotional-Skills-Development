import { motion } from 'framer-motion';
import { useState } from 'react';
import { MODULES } from '../data/modules';
import { useApp } from '../app/AppState';
import { navigate } from '../app/useHashRoute';
import { IconButton } from '../components/IconButton';
import { HomeIcon, StarIcon } from '../components/Icons';
import { ProgressBar } from '../components/ProgressBar';

const card = 'rounded-4xl bg-white/95 p-7 shadow-soft';

export function TeacherScreen() {
  const { progress, moduleStats, resetProgress } = useApp();
  const [confirm, setConfirm] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const rows = MODULES.map((m) => {
    const st = moduleStats(m.id);
    const p = progress.modules[m.id];
    const correct = p?.correct ?? 0;
    const wrong = p?.wrong ?? 0;
    const attempts = correct + wrong;
    return { m, st, correct, wrong, acc: attempts ? Math.round((correct / attempts) * 100) : null };
  });
  const totalActs = rows.reduce((s, r) => s + r.st.total, 0);
  const doneActs = rows.reduce((s, r) => s + r.st.done, 0);
  const totalCorrect = rows.reduce((s, r) => s + r.correct, 0);
  const totalWrong = rows.reduce((s, r) => s + r.wrong, 0);
  const stars = rows.reduce((s, r) => s + r.st.stars, 0);
  const maxStars = rows.reduce((s, r) => s + r.st.maxStars, 0);
  const accuracy = totalCorrect + totalWrong ? Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100) : 0;

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-0 top-0 flex h-[110px] items-center gap-5 px-6">
        <IconButton label="Басты бет" onClick={() => navigate('/')}>
          <HomeIcon size={38} />
        </IconButton>
        <h1 className="rounded-full bg-white/90 px-8 py-3 text-5xl font-black text-ink shadow-soft">Педагогке</h1>
      </div>

      <div data-scrollable className="scroll-soft absolute inset-x-6 bottom-6 top-[120px] overflow-y-auto rounded-5xl pr-2" style={{ touchAction: 'pan-y' }}>
        <div className="grid grid-cols-[1fr_520px] gap-6">
          <section className={card}>
            <h2 className="mb-3 text-3xl font-black text-lilac-700">Қолданба туралы</h2>
            <p className="text-xl font-semibold leading-relaxed text-ink/85">
              «Әлеуметтік-эмоционалдық дағдыларды дамыту» — мектепке дейінгі 4–5 жастағы балаларға (тәрбиеленушілерге) арналған интерактивті оқу қолданбасы.
              Ол баспа түріндегі дидактикалық материалдың негізінде жасалып, 9 бөлімнен тұрады. Әр бөлімде 2–3 ойын-тапсырма бар.
            </p>
            <h3 className="mb-2 mt-5 text-2xl font-black text-ink">Қалай пайдалану керек</h3>
            <ul className="list-disc space-y-1 pl-7 text-xl font-semibold leading-relaxed text-ink/85">
              <li>Басты беттен бөлімді таңдаңыз. Жоғарыда — тапсырма нұсқаулығы.</li>
              <li>Суретті саусақпен немесе тінтуірмен <b>сүйреп апаруға</b> болады, не болмаса алдымен суретті, содан кейін орнын <b>басуға</b> болады.</li>
              <li>Қате жауап жазаланбайды: бала «Тағы бір рет байқап көр!» деген жылы сөз естиді.</li>
              <li>Тапсырма соңында 1–3 жұлдыз беріледі: қатесіз — 3, 1–3 қате — 2, одан көп — 1.</li>
              <li>«↻» — тапсырманы қайта бастау (суреттер араласады), «→» — келесі тапсырма.</li>
              <li>Балалар әлі оқи алмайтындықтан, барлық тапсырма <b>қазақша дауыстап айтылады</b>: нұсқаулық, сұрақ, жауап нұсқалары, суреттің атауы, мадақтау сөздері. Қайта тыңдау үшін 🔊 белгісін немесе мәтінді басыңыз.</li>
              <li>Баптауларда дыбыс, әуен және дауыстап оқуды қосып-өшіруге болады. Колонка немесе құлаққап қосылғанын тексеріңіз.</li>
              <li>Интерактивті тақтада толық экран режимін қолданыңыз.</li>
            </ul>
            <p className="mt-4 rounded-3xl bg-mint-100 px-5 py-3 text-lg font-bold text-mint-700">
              Нәтижелер тек осы құрылғыда сақталады. Тіркелу мен жеке деректер қажет емес.
            </p>
          </section>

          <section className={`${card} flex flex-col gap-5`}>
            <h2 className="text-3xl font-black text-lilac-700">Жалпы нәтиже</h2>
            <div>
              <div className="mb-1 text-xl font-bold text-ink/70">Орындалған тапсырмалар</div>
              <ProgressBar value={doneActs} total={totalActs} color="#8E6BF0" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Stat label="Дұрыс жауап" value={totalCorrect} color="#23885A" />
              <Stat label="Қайта байқау" value={totalWrong} color="#FF8F5A" />
              <Stat label="Дәлдік" value={`${accuracy}%`} color="#2373B8" />
              <Stat label="Жұлдыз" value={`${stars}/${maxStars}`} color="#E09A00" />
            </div>
            {!confirm ? (
              <button type="button" onClick={() => setConfirm(true)} className="btn-3d rounded-full bg-rose-100 px-6 py-4 text-2xl font-black text-rose-500">
                Нәтижелерді тазалау
              </button>
            ) : (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="rounded-3xl bg-rose-100 p-4 text-center">
                <p className="mb-3 text-xl font-black text-rose-500">Барлық нәтиже өшіріледі. Сенімдісіз бе?</p>
                <div className="flex justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      resetProgress();
                      setConfirm(false);
                      setResetDone(true);
                      window.setTimeout(() => setResetDone(false), 2500);
                    }}
                    className="btn-3d rounded-full bg-rose-500 px-6 py-3 text-xl font-black text-white"
                  >
                    Иә, тазалау
                  </button>
                  <button type="button" onClick={() => setConfirm(false)} className="btn-3d rounded-full bg-white px-6 py-3 text-xl font-black text-ink">
                    Жоқ
                  </button>
                </div>
              </motion.div>
            )}
            {resetDone && <p className="text-center text-xl font-black text-mint-700">Нәтижелер тазаланды ✓</p>}
          </section>
        </div>

        <section className={`${card} mt-6`}>
          <h2 className="mb-4 text-3xl font-black text-lilac-700">Бөлімдер және оқу мақсаттары</h2>
          <table className="w-full border-separate border-spacing-y-3 text-left">
            <thead>
              <tr className="text-lg font-black text-ink/60">
                <th className="px-3">Бөлім</th>
                <th className="px-3">Оқу мақсаты</th>
                <th className="px-3 text-center">Тапсырма</th>
                <th className="px-3 text-center">Дұрыс</th>
                <th className="px-3 text-center">Қайта байқау</th>
                <th className="px-3 text-center">Дәлдік</th>
                <th className="px-3 text-center">Жұлдыз</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ m, st, correct, wrong, acc }) => (
                <tr key={m.id} className="bg-cream align-top">
                  <td className="w-[300px] rounded-l-3xl px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl font-black text-white" style={{ background: m.color }}>
                        {m.number}
                      </span>
                      <div>
                        <div className="text-xl font-black leading-tight text-ink">{m.title}</div>
                        <div className="text-sm font-bold text-ink/50">{m.source}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-lg font-semibold leading-snug text-ink/80">{m.objective}</td>
                  <td className="px-3 py-3 text-center text-2xl font-black text-ink">
                    {st.done}/{st.total}
                  </td>
                  <td className="px-3 py-3 text-center text-2xl font-black text-mint-700">{correct}</td>
                  <td className="px-3 py-3 text-center text-2xl font-black text-peach-500">{wrong}</td>
                  <td className="px-3 py-3 text-center text-2xl font-black text-sky-700">{acc === null ? '—' : `${acc}%`}</td>
                  <td className="rounded-r-3xl px-3 py-3 text-center">
                    <span className="inline-flex items-center gap-1 text-2xl font-black text-ink">
                      <StarIcon size={28} filled={st.stars > 0} /> {st.stars}/{st.maxStars}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="rounded-3xl bg-cream px-5 py-4">
      <div className="text-lg font-bold text-ink/60">{label}</div>
      <div className="text-4xl font-black" style={{ color }}>
        {value}
      </div>
    </div>
  );
}
