const COLORES = {
  Tecnología: ['#003B5C', '#1d7fa8'],
  Cultura: ['#5b3a1e', '#d9a441'],
  Académico: ['#2f4f3a', '#8fb996'],
  Deportes: ['#7a1f2b', '#e07a5f'],
};

export default function Cover({ categoria, height = 90, large = false }) {
  const [a, b] = COLORES[categoria] || COLORES.Tecnología;
  return (
    <div className={large ? 'cover cover-lg' : 'cover'} style={{ background: `linear-gradient(135deg, ${a}, ${b})`, height }}>
      <span>{categoria}</span>
    </div>
  );
}
