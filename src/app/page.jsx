import styles from "./page.module.css";
import database from "@/database/database";


export default async function Home() {

  const agendamentos = await database.query(
    "SELECT * FROM agendamentos ORDER BY data, horario"
  );

  const maquiagens = await database.query("SELECT * FROM maquiagens");

  async function salvarAgendamento(formData) {
  "use server";

  const cliente = formData.get("cliente");
  const data = formData.get("data");
  const horario = formData.get("horario");
  const maquiagem = formData.get("maquiagem");

  const existe = await database.query(
    "SELECT id FROM agendamentos WHERE data = $1 AND horario = $2",
    [data, horario]
  );

  if (existe.rows.length > 0) {
    return; 
  }

  await database.query(
    "INSERT INTO agendamentos (cliente, data, horario, maquiagem) VALUES ($1,$2,$3,$4)",
    [cliente, data, horario, maquiagem]
  );
}


  return (
    <div className={styles.page}>
      <div className={styles.main}>


        <div className={styles.header}>
  <img src="/logo.png" alt="MK Makeup" className={styles.logoSmall} />
  <div>
    <h1 className={styles.title}>MK Makeup</h1>
    <p className={styles.text}>Agendamentos com Mariana Kelly</p>
  </div>
</div>

        {/* FORMULÁRIO */}
        <h2 className={styles.subtitle}>Agende seu horário</h2>
        <form action={salvarAgendamento} className={styles.form}>
          <input name="cliente" placeholder="Nome do cliente" required />
          <input type="date" name="data" required />
          <input type="time" name="horario" required />
          
          <select name="maquiagem" required>
<option value="">Escolha a maquiagem</option>
{maquiagens.rows.map((m) => (
<option key={m.id} value={m.nome}>
{m.nome} - R$ {Number(m.valor).toFixed(2)}
</option>
))}
</select>
          
          <button>Agendar</button>
        </form>


        {/* AGENDAMENTOS */}
        <h2 className={styles.subtitle}>Próximos Agendamentos</h2>
        {agendamentos.rows.map(a => (
          <div key={a.id} className={styles.card}>
  <strong>{a.cliente}</strong>
  <span>
    {new Date(a.data).toLocaleDateString("pt-BR")} • {a.horario}
  </span>
  <p className={styles.text}>Maquiagem: {a.maquiagem}</p>
</div>

        ))}

        {/* MAQUIAGENS */}
        <h2 className={styles.subtitle}>Modelos de Maquiagem</h2>
        <div className={styles.grid}>
          {maquiagens.rows.map(m => (
            <div key={m.id} className={styles.makeupCard}>
              <img src={m.imagem} />
              <h3 className={styles.subtitle}>{m.nome}</h3>
              <p className={styles.text}>{m.descricao}</p>
              <strong>R$ {Number(m.valor).toFixed(2)}</strong>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}