import React from 'react';

/* ═══════════════════════════════════════════════════════════
   1. 나의 살사 여정 — 레벨 로드맵
═══════════════════════════════════════════════════════════ */
export const LevelRoadmapInfographic: React.FC = () => {
  const levels = [
    {
      tag: 'L1', label: '입문', icon: '🟢',
      gradient: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-200 dark:border-emerald-700/50',
      dot: 'bg-emerald-500',
      barColor: 'bg-emerald-400',
      goal: '혼자서 스텝 밟기',
      skills: ['음악 이해 & 클라베', '베이직 스텝 (On1)', '체중 이동', '8박자 타이밍'],
      duration: '1~3개월',
    },
    {
      tag: 'L2', label: '초급', icon: '🔵',
      gradient: 'from-sky-500 to-blue-600',
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      border: 'border-sky-200 dark:border-sky-700/50',
      dot: 'bg-sky-500',
      barColor: 'bg-sky-400',
      goal: '파트너와 함께 움직이기',
      skills: ['프레임 & 홀딩', '코파 & 턴', 'CBL 패턴', '리드 & 팔로우'],
      duration: '3~9개월',
    },
    {
      tag: 'L3', label: '중급', icon: '🟡',
      gradient: 'from-amber-500 to-orange-500',
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-200 dark:border-amber-700/50',
      dot: 'bg-amber-500',
      barColor: 'bg-amber-400',
      goal: '음악에 몸으로 반응하기',
      skills: ['샤인 & 풋워크', '셋엔타 패턴', '뮤지컬리티', '스타일링'],
      duration: '9개월~2년',
    },
    {
      tag: 'L4', label: '고급', icon: '🔴',
      gradient: 'from-rose-500 to-red-600',
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      border: 'border-rose-200 dark:border-rose-700/50',
      dot: 'bg-rose-500',
      barColor: 'bg-rose-400',
      goal: '소셜 댄스의 제왕',
      skills: ['즉흥 improvisation', '클라베 해석', '소셜 에티켓', '파트너 빛내기'],
      duration: '2년 이상',
    },
  ];

  return (
    <div className="py-10 px-4 md:px-8 lg:px-12">
      <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl shadow-indigo-500/10 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-tr from-emerald-100 to-sky-100 dark:from-emerald-950/30 dark:to-sky-950/30 rounded-full blur-3xl opacity-60 pointer-events-none" />

        {/* Header */}
        <div className="relative text-center mb-10">
          <span className="inline-block text-xs font-black tracking-[0.3em] text-indigo-500 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-950/50 px-4 py-1.5 rounded-full mb-4">
            ✦ Visual Summary ✦
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4 break-keep leading-tight">
            🗺️ 나의 살사 여정
          </h2>
          <div className="flex justify-center gap-1.5 mb-4">
            {levels.map(l => (
              <div key={l.tag} className={`h-1.5 w-10 rounded-full ${l.barColor}`} />
            ))}
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-base">레벨별 로드맵 — 지금 내 위치를 확인하세요</p>
        </div>

        {/* Level Cards Row */}
        <div className="relative flex flex-col lg:flex-row gap-3 items-stretch">
          {levels.map((l, i) => (
            <React.Fragment key={l.tag}>
              <div className={`flex-1 rounded-2xl border-2 ${l.border} ${l.bg} p-6 flex flex-col gap-4 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5`}>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1.5 rounded-xl text-white text-xs font-black tracking-wider shadow-md bg-gradient-to-br ${l.gradient}`}>
                    {l.tag}
                  </span>
                  <span className="text-lg font-black text-slate-800 dark:text-slate-100">{l.icon} {l.label}</span>
                </div>

                <ul className="space-y-2.5 flex-1">
                  {l.skills.map(s => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                      <span className={`w-2 h-2 rounded-full ${l.dot} flex-shrink-0 shadow-sm`} />
                      {s}
                    </li>
                  ))}
                </ul>

                <div className={`rounded-xl px-4 py-3 text-white text-center bg-gradient-to-r ${l.gradient} shadow-md`}>
                  <div className="text-[10px] font-bold opacity-75 uppercase tracking-widest mb-0.5">핵심 목표</div>
                  <div className="text-sm font-bold">{l.goal}</div>
                </div>

                <div className="text-center text-xs text-slate-400 dark:text-slate-500 font-medium">⏱ {l.duration}</div>
              </div>

              {i < 3 && (
                <div className="flex items-center justify-center text-slate-300 dark:text-slate-600 flex-shrink-0 py-2 lg:py-0">
                  <span className="text-2xl font-black hidden lg:block">›</span>
                  <span className="text-2xl font-black lg:hidden">↓</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom Quote */}
        <div className="relative mt-8 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 p-5 text-center text-white shadow-lg shadow-indigo-500/30">
          <p className="font-bold text-base lg:text-lg break-keep">
            💡 레벨은 계단이 아닌 나선형 — 올라갈수록 처음이 새롭게 보인다
          </p>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   2. 살사 음악 완전 해부도
═══════════════════════════════════════════════════════════ */
interface InstrumentCardProps {
  name: string;
  icon: string;
  role: string;
  sound: string;
  response: string;
  bg: string;
  border: string;
  dot: string;
  labelColor: string;
}

const InstrumentCard: React.FC<InstrumentCardProps> = ({
  name, icon, role, sound, response, bg, border, dot, labelColor,
}) => (
  <div className={`rounded-2xl border-2 ${border} ${bg} p-5 flex flex-col gap-3 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5`}>
    <div className="flex items-center gap-2.5">
      <span className="text-2xl leading-none">{icon}</span>
      <div>
        <div className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">{role}</div>
        <div className={`text-sm font-black ${labelColor}`}>{name}</div>
      </div>
    </div>
    <div className="rounded-xl bg-white/70 dark:bg-black/20 border border-white dark:border-white/10 px-3 py-2 text-center">
      <span className="text-slate-700 dark:text-slate-200 text-sm font-mono font-bold">{sound}</span>
    </div>
    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
      <span className={`w-2 h-2 rounded-full ${dot} flex-shrink-0`} />
      → {response}
    </div>
  </div>
);

export const MusicAnatomyInfographic: React.FC = () => {
  const instruments: InstrumentCardProps[] = [
    {
      name: '클라베 (Clave)', icon: '🪘', role: '리듬의 뼈대 · 심장',
      sound: '"딱-딱-딱... 딱-딱"', response: '타이밍의 기준 & 스텝',
      bg: 'bg-red-50 dark:bg-red-950/40',
      border: 'border-red-200 dark:border-red-700/50',
      dot: 'bg-red-500',
      labelColor: 'text-red-700 dark:text-red-300',
    },
    {
      name: '콩가 (Congas)', icon: '🥁', role: '주 타악기 · 그루브',
      sound: '"둥-딱-둥-딱" 툼바오', response: '힙으로 그루브 표현',
      bg: 'bg-orange-50 dark:bg-orange-950/40',
      border: 'border-orange-200 dark:border-orange-700/50',
      dot: 'bg-orange-500',
      labelColor: 'text-orange-700 dark:text-orange-300',
    },
    {
      name: '팀발레스 (Timbales)', icon: '🥁', role: '금속 드럼 · 에너지',
      sound: '"챙챙!" 필인(Fill-in)', response: '에너지 UP & 프리즈',
      bg: 'bg-yellow-50 dark:bg-yellow-950/40',
      border: 'border-yellow-200 dark:border-yellow-700/50',
      dot: 'bg-yellow-500',
      labelColor: 'text-yellow-700 dark:text-yellow-300',
    },
    {
      name: '피아노 몬투노 (Piano Montuno)', icon: '🎹', role: '반복 멜로디 · 색채',
      sound: '"땡-땡-땡-땡" 반복', response: '샤인 & 풋워크 전환',
      bg: 'bg-teal-50 dark:bg-teal-950/40',
      border: 'border-teal-200 dark:border-teal-700/50',
      dot: 'bg-teal-500',
      labelColor: 'text-teal-700 dark:text-teal-300',
    },
    {
      name: '관악기 (Brass)', icon: '🎺', role: '트럼펫·트롬본 · 멜로디',
      sound: '"빠빠빵!" 브라스 히트', response: '프리즈 & 에너지 폭발',
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      border: 'border-sky-200 dark:border-sky-700/50',
      dot: 'bg-sky-500',
      labelColor: 'text-sky-700 dark:text-sky-300',
    },
    {
      name: '베이스 (Bass)', icon: '🎸', role: '리듬의 뿌리 · 그루브',
      sound: '"쿵-따-쿵..." 툼바오', response: '무게중심 이동 신호',
      bg: 'bg-purple-50 dark:bg-purple-950/40',
      border: 'border-purple-200 dark:border-purple-700/50',
      dot: 'bg-purple-500',
      labelColor: 'text-purple-700 dark:text-purple-300',
    },
  ];

  return (
    <div className="py-10 px-4 md:px-8 lg:px-12">
      <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-bl from-amber-100/70 to-transparent dark:from-amber-950/30 dark:to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-teal-100/70 to-transparent dark:from-teal-950/30 dark:to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative text-center mb-10">
          <span className="inline-block text-xs font-black tracking-[0.3em] text-amber-600 dark:text-amber-400 uppercase bg-amber-50 dark:bg-amber-950/50 px-4 py-1.5 rounded-full mb-4">
            ✦ Visual Summary ✦
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4 break-keep leading-tight">
            🎺 살사 음악 완전 해부도
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-purple-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-base">6가지 악기를 귀로 분리하면, 몸이 알아서 반응한다</p>
        </div>

        {/* Top 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {instruments.slice(0, 3).map(inst => (
            <InstrumentCard key={inst.name} {...inst} />
          ))}
        </div>

        {/* Center dancer emblem */}
        <div className="flex justify-center items-center gap-6 my-4">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-slate-200 dark:to-slate-700" />
          <div className="relative flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-2xl border-4 border-slate-600 dark:border-slate-700">
            <span className="text-3xl select-none">🕺</span>
          </div>
          <div className="text-center flex-shrink-0">
            <div className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">댄서</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">몸으로 번역</div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-slate-200 dark:to-slate-700" />
        </div>

        {/* Bottom 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
          {instruments.slice(3).map(inst => (
            <InstrumentCard key={inst.name} {...inst} />
          ))}
        </div>

        {/* Bottom Tip */}
        <div className="relative mt-8 rounded-2xl bg-gradient-to-r from-red-500 to-orange-600 p-5 text-center text-white shadow-lg shadow-orange-500/30">
          <p className="font-bold text-base lg:text-lg break-keep">
            🎧 클라베를 귀로 잡으면, 박자를 절대 잃지 않는다!
          </p>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   3. 파트너 연결의 기술
═══════════════════════════════════════════════════════════ */
export const PartnerConnectionInfographic: React.FC = () => {
  const positions = [
    {
      name: 'Open Position',
      icon: '↔️',
      desc: '넓은 거리, 샤인·턴에 적합',
      detail: '팔꿈치 살짝 굽혀 손목 연결',
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      border: 'border-sky-200 dark:border-sky-700/50',
    },
    {
      name: 'Close Position',
      icon: '🫂',
      desc: '중거리 — 살사의 기본 홀드',
      detail: '오른손 팔로워 등 · 왼손 연결',
      bg: 'bg-indigo-50 dark:bg-indigo-950/40',
      border: 'border-indigo-200 dark:border-indigo-700/50',
    },
    {
      name: 'Side-by-Side',
      icon: '🤝',
      desc: '나란히 — 패턴 전환 시 사용',
      detail: '같은 방향 · 어깨 나란히',
      bg: 'bg-violet-50 dark:bg-violet-950/40',
      border: 'border-violet-200 dark:border-violet-700/50',
    },
  ];

  const techniques = [
    {
      name: '코파 (Copa)',
      icon: '👑',
      desc: '오버헤드 아치 — 살사의 시그니처 턴',
      detail: '머리 위 아치 통과 회전',
      badgeBg: 'bg-teal-500',
      bg: 'bg-teal-50 dark:bg-teal-950/40',
      border: 'border-teal-200 dark:border-teal-700/50',
    },
    {
      name: 'CBL',
      icon: '✋',
      desc: '크로스 바디 리드 — 파트너와 위치 교환',
      detail: '8박자 안에 크로스 패턴 완성',
      badgeBg: 'bg-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-950/40',
      border: 'border-orange-200 dark:border-orange-700/50',
    },
    {
      name: 'Inside / Outside',
      icon: '🔄',
      desc: '핸들 방향으로 안·밖 턴 결정',
      detail: '리드 손 방향이 곧 신호',
      badgeBg: 'bg-violet-500',
      bg: 'bg-violet-50 dark:bg-violet-950/40',
      border: 'border-violet-200 dark:border-violet-700/50',
    },
  ];

  return (
    <div className="py-10 px-4 md:px-8 lg:px-12">
      <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-20 right-0 w-80 h-80 bg-gradient-to-bl from-sky-100/70 to-transparent dark:from-sky-950/30 dark:to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-0 w-80 h-80 bg-gradient-to-tr from-indigo-100/70 to-transparent dark:from-indigo-950/30 dark:to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative text-center mb-10">
          <span className="inline-block text-xs font-black tracking-[0.3em] text-sky-600 dark:text-sky-400 uppercase bg-sky-50 dark:bg-sky-950/50 px-4 py-1.5 rounded-full mb-4">
            ✦ Visual Summary ✦
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4 break-keep leading-tight">
            🤝 파트너 연결의 기술
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-base">힘이 아닌 에너지의 신호로 리드한다</p>
        </div>

        {/* Section 1: Holding Positions */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-sky-500 text-white text-sm font-black flex items-center justify-center shadow-md">1</span>
            <h3 className="text-base font-black text-slate-700 dark:text-slate-200">홀딩 포지션</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {positions.map(p => (
              <div key={p.name} className={`rounded-2xl border-2 ${p.border} ${p.bg} p-5 flex flex-col gap-2.5 shadow-sm hover:shadow-lg transition-all duration-300`}>
                <div className="text-3xl">{p.icon}</div>
                <div className="font-black text-slate-800 dark:text-slate-100 text-sm">{p.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{p.desc}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500 bg-white/60 dark:bg-white/5 border border-slate-100 dark:border-slate-700 rounded-xl px-3 py-2">{p.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Lead & Follow */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-indigo-500 text-white text-sm font-black flex items-center justify-center shadow-md">2</span>
            <h3 className="text-base font-black text-slate-700 dark:text-slate-200">프레임 & 커넥션 원리</h3>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border-2 border-indigo-200 dark:border-indigo-700/50 p-5 text-center shadow-sm hover:shadow-lg transition-all">
              <div className="text-4xl mb-2">👨</div>
              <div className="font-black text-indigo-700 dark:text-indigo-300 text-base mb-3">LEAD (리드)</div>
              <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1 text-left max-w-[180px] mx-auto">
                <li className="flex gap-1.5"><span className="text-indigo-400">▸</span>텐션·압력으로 신호 전달</li>
                <li className="flex gap-1.5"><span className="text-indigo-400">▸</span>몸 중심이 먼저 이동</li>
                <li className="flex gap-1.5"><span className="text-indigo-400">▸</span>공간을 만들어 줌</li>
              </ul>
            </div>

            <div className="flex sm:flex-col items-center justify-center gap-2 flex-shrink-0 py-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-500 to-indigo-500 flex items-center justify-center text-white text-base shadow-lg">🔥</div>
              <div className="text-center">
                <div className="text-xs font-black text-slate-700 dark:text-slate-200 bg-gradient-to-r from-rose-50 to-indigo-50 dark:from-rose-950/40 dark:to-indigo-950/40 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 whitespace-nowrap">
                  CONNECTION
                </div>
              </div>
            </div>

            <div className="flex-1 w-full rounded-2xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-700/50 p-5 text-center shadow-sm hover:shadow-lg transition-all">
              <div className="text-4xl mb-2">👩</div>
              <div className="font-black text-rose-700 dark:text-rose-300 text-base mb-3">FOLLOW (팔로우)</div>
              <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1 text-left max-w-[180px] mx-auto">
                <li className="flex gap-1.5"><span className="text-rose-400">▸</span>에너지를 느끼고 반응</li>
                <li className="flex gap-1.5"><span className="text-rose-400">▸</span>예측 않고 기다림</li>
                <li className="flex gap-1.5"><span className="text-rose-400">▸</span>프레임 유지가 핵심</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 3: Techniques */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-xl bg-teal-500 text-white text-sm font-black flex items-center justify-center shadow-md">3</span>
            <h3 className="text-base font-black text-slate-700 dark:text-slate-200">핵심 패턴 기술</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {techniques.map(t => (
              <div key={t.name} className={`rounded-2xl border-2 ${t.border} ${t.bg} p-5 flex flex-col gap-3 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
                <div className="text-2xl">{t.icon}</div>
                <div className="font-black text-slate-800 dark:text-slate-100 text-sm">{t.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{t.desc}</div>
                <div className={`text-xs text-white ${t.badgeBg} rounded-xl px-3 py-2 font-semibold text-center shadow-sm`}>{t.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative mt-6 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 p-5 text-center text-white shadow-lg shadow-sky-500/30">
          <p className="font-bold text-base lg:text-lg break-keep">
            ⭐ 핵심: 힘이 아닌 에너지의 신호로 리드하라!
          </p>
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   4. 뮤지컬리티 & 소셜 댄스 마스터
═══════════════════════════════════════════════════════════ */
export const MusicSocialInfographic: React.FC = () => {
  const instrumentReactions = [
    { inst: '클라베', body: '스텝 타이밍 기준' },
    { inst: '콩가', body: '힙 그루브 & 체중이동' },
    { inst: '팀발레스', body: '에너지 UP & 프리즈' },
    { inst: '브라스 히트', body: '프리즈 & 강조 동작' },
  ];

  const songParts = [
    { part: '인트로', action: '기다리고 리듬 파악', color: 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200' },
    { part: '버소', action: '기본 패턴 시작', color: 'bg-orange-200 dark:bg-orange-800/60 text-orange-800 dark:text-orange-200' },
    { part: '코로', action: '에너지 UP ↑ 큰 패턴', color: 'bg-red-200 dark:bg-red-900/60 text-red-800 dark:text-red-200' },
    { part: '맘보', action: '샤인 & 즉흥 풋워크', color: 'bg-purple-200 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200' },
    { part: '아웃트로', action: '마무리 & 정중한 끝', color: 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200' },
  ];

  const improvSteps = [
    { step: '1', label: '듣기', icon: '👂' },
    { step: '2', label: '느끼기', icon: '🔥' },
    { step: '3', label: '연결', icon: '🔗' },
    { step: '4', label: '표현', icon: '✨' },
  ];

  const etiquette = [
    '청결·향수 조절',
    '정중한 초대 & 거절 수용',
    '충고 절대 금지',
    '실내 댄스 방향 준수',
    '파트너를 빛나게 하기',
  ];

  return (
    <div className="py-10 px-4 md:px-8 lg:px-12">
      <div className="relative bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gradient-to-bl from-rose-100/60 to-transparent dark:from-rose-950/20 dark:to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-purple-100/60 to-transparent dark:from-purple-950/20 dark:to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative text-center mb-10">
          <span className="inline-block text-xs font-black tracking-[0.3em] text-rose-600 dark:text-rose-400 uppercase bg-rose-50 dark:bg-rose-950/50 px-4 py-1.5 rounded-full mb-4">
            ✦ Visual Summary ✦
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white mb-4 break-keep leading-tight">
            🎭 뮤지컬리티 & 소셜 댄스
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400 text-base">음악을 몸으로 번역하는 고급 기술</p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          {/* 악기 반응 가이드 */}
          <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/40 border-2 border-teal-200 dark:border-teal-700/50 p-6 shadow-sm hover:shadow-lg transition-all">
            <div className="font-black text-teal-700 dark:text-teal-300 text-base mb-5 flex items-center gap-2">
              🎺 악기 반응 가이드
            </div>
            <div className="space-y-3">
              {instrumentReactions.map(r => (
                <div key={r.inst} className="flex items-center gap-3 text-sm">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 bg-white/70 dark:bg-black/20 border border-teal-100 dark:border-teal-800 rounded-lg px-2.5 py-1 w-20 text-center flex-shrink-0">
                    {r.inst}
                  </span>
                  <span className="text-teal-500 font-black text-base">→</span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">{r.body}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 노래 구조 전략 */}
          <div className="rounded-2xl bg-orange-50 dark:bg-orange-950/40 border-2 border-orange-200 dark:border-orange-700/50 p-6 shadow-sm hover:shadow-lg transition-all">
            <div className="font-black text-orange-700 dark:text-orange-300 text-base mb-5 flex items-center gap-2">
              🎵 노래 구조 전략
            </div>
            <div className="space-y-2">
              {songParts.map(s => (
                <div key={s.part} className="flex items-center gap-3 text-xs">
                  <span className={`${s.color} rounded-lg px-2.5 py-1 font-black w-16 text-center flex-shrink-0`}>
                    {s.part}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">{s.action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 즉흥 4단계 */}
          <div className="rounded-2xl bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-700/50 p-6 shadow-sm hover:shadow-lg transition-all">
            <div className="font-black text-purple-700 dark:text-purple-300 text-base mb-5 flex items-center gap-2">
              🎲 즉흥 연주 4단계
            </div>
            <div className="flex items-center justify-between gap-2">
              {improvSteps.map((s, i) => (
                <React.Fragment key={s.step}>
                  <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-black text-sm shadow-lg">
                      {s.step}
                    </div>
                    <span className="text-lg leading-none">{s.icon}</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">{s.label}</span>
                  </div>
                  {i < 3 && (
                    <span className="text-slate-300 dark:text-slate-600 font-black text-xl flex-shrink-0 mb-8">›</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* 소셜 에티켓 */}
          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-700/50 p-6 shadow-sm hover:shadow-lg transition-all">
            <div className="font-black text-rose-700 dark:text-rose-300 text-base mb-5 flex items-center gap-2">
              🌸 소셜 에티켓 5계명
            </div>
            <ul className="space-y-2.5">
              {etiquette.map((rule, i) => (
                <li key={rule} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs font-black flex items-center justify-center flex-shrink-0 shadow-sm">
                    {i + 1}
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative rounded-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-rose-600 p-5 text-center text-white shadow-lg shadow-rose-500/30">
          <p className="font-bold text-base lg:text-lg break-keep">
            🌟 소셜의 법칙: 파트너를 빛나게 하는 사람이 진짜 고수!
          </p>
        </div>
      </div>
    </div>
  );
};
