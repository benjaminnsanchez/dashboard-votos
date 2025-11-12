import React, { useState, useEffect } from "react";
import "./VoteDashboard.css";

export default function VoteDashboard() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
const [update , setUpdate] = useState(false)
const standsCicloSuperior = data?.filter((vuelo) => vuelo.orientacion !== "Ciclo Basico") || [];
const standsCicloBasico = data?.filter((vuelo) => vuelo.orientacion !== "Electromecanica"&& vuelo.orientacion !=="Química"&& vuelo.orientacion !=="EPS" && vuelo.orientacion !=="Programación") || [];
  const url = "https://conteo-de-votos-2025.vercel.app/stands"
   const votosCicloBasico = data?.filter((vuelo) => vuelo.orientacion !== "Electromecanica"&& vuelo.orientacion !=="Química"&& vuelo.orientacion !=="EPS" && vuelo.orientacion !=="Programación") || [];
     const votosCicloSuperior = data?.filter((vuelo) => vuelo.orientacion !== "Ciclo Basico") || [];
  const updateState = ()=>{
    if(update===false){
      setUpdate(true)
    }if (update===true) {
      setUpdate(false)
    }
 
  }
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al obtener datos:", err)
        setLoading(false)
      });
  }, [update]);

  if (loading) return <p style={{ padding: "20px" }}>Cargando votos.</p>;
  if (!data.length) return <p style={{ padding: "20px" }}>No hay datos disponibles.</p>;


  const totalVotesCicloBasico = votosCicloBasico.reduce((acc, s) => acc + s.votos, 0);
  const leaderCicloBasico = votosCicloBasico.reduce((a, b) => (a.votos > b.votos ? a : b));

  const totalVotesCicloSuperior = votosCicloSuperior.reduce((acc, s) => acc + s.votos, 0);
  const leaderCicloSuperior = votosCicloSuperior.reduce((a, b) => (a.votos > b.votos ? a : b));
  
  const top3CicloBasico = [...votosCicloBasico].sort((a, b) => b.votos - a.votos).slice(0, 3);
   const top3CicloSuperior = [...votosCicloSuperior].sort((a, b) => b.votos - a.votos).slice(0, 3);
console.log(standsCicloBasico)
  return (
    <>
        <div className="dashboard">
      <header className="header">
        <div className="header-left">
          <h2>Expotec Técnica N1</h2>
          <h2>Votos de Ciclo Superior</h2>
        </div>
        <button onClick={updateState} className="update-btn">Actualizar</button>
      </header>

      <div className="stats-grid">
        <StatCard title="Votos Totales" value={totalVotesCicloSuperior.toLocaleString()} />
        <StatCard title="Stands Totales" value={standsCicloSuperior.length} />
        <StatCard title="Stand Ganador" value={leaderCicloSuperior.nombre} />
      </div>

      <div className="main-grid">

        <div className="vote-section">
          <h2>Primeros 3 Stands</h2>
          {top3CicloSuperior.map((stand) => {
            const percent = ((stand.votos / totalVotesCicloSuperior) * 100).toFixed(1);
            return (
              <VoteCard
                key={stand.nombre}
                name={stand.nombre}
                votes={stand.votos}
                percent={percent}
                color={stand.color || "#1173d4"}
              />
            );
          })}
        </div>
        <div className="leaderboard">
          <h2>Tabla de Puestos</h2>
          <table>
            <thead>
              <tr>
                <th>Puesto</th>
                <th>Stand</th>
                <th>Votos</th>
              </tr>
            </thead>
            <tbody>
              {[...votosCicloSuperior]
                .sort((a, b) => b.votos - a.votos)
                .map((s, index) => (
                  <LeaderboardRow
                    key={s.nombre}
                    rank={`${index + 1}.`}
                    name={s.nombre}
                    votes={s.votos}
                  />
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
     <div className="dashboard">
      <header className="header">
        <div className="header-left">
          <h2>Votos de Ciclo Basico</h2>
        </div>
        <button onClick={updateState} className="update-btn">Actualizar</button>
      </header>

      <div className="stats-grid">
        <StatCard title="Votos Totales" value={totalVotesCicloBasico.toLocaleString()} />
        <StatCard title="Stands Totales" value={standsCicloBasico.length} />
        <StatCard title="Stand Ganador" value={leaderCicloBasico.nombre} />
      </div>

      <div className="main-grid">

        <div className="vote-section">
          <h2>Primeros 3 Stands</h2>
          {top3CicloBasico.map((stand) => {
            const percent = ((stand.votos / totalVotesCicloBasico) * 100).toFixed(1);
            return (
              <VoteCard
                key={stand.nombre}
                name={stand.nombre}
                votes={stand.votos}
                percent={percent}
                color={stand.color || "#1173d4"}
              />
            );
          })}
        </div>
        <div className="leaderboard">
          <h2>Tabla de Puestos</h2>
          <table>
            <thead>
              <tr>
                <th>Puesto</th>
                <th>Stand</th>
                <th>Votos</th>
              </tr>
            </thead>
            <tbody>
              {[...votosCicloBasico]
                .sort((a, b) => b.votos - a.votos)
                .map((s, index) => (
                  <LeaderboardRow
                    key={s.nombre}
                    rank={`${index + 1}.`}
                    name={s.nombre}
                    votes={s.votos}
                  />
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    </>

  );
}

const StatCard = ({ title, value }) => (
  <div className="stat-card">
    <p className="stat-title">{title}</p>
    <p className="stat-value">{value}</p>
  </div>
);

const VoteCard = ({ name, votes, percent, color }) => (
  <div className="vote-card">
    <div className="vote-info">
      <div
        className="vote-img"
      ></div>
      <div>
        <p className="vote-name">{name}</p>
        <p className="vote-count">{votes} votos</p>
      </div>
      <div className="vote-percent">{percent}%</div>
    </div>
    <div className="progress-bar">
      <div
        className="progress"
        style={{
          width: `${percent}%`,
          backgroundColor: color,
          transition: "width 0.8s ease",
        }}
      ></div>
    </div>
  </div>
);

const LeaderboardRow = ({ rank, name, votes }) => (
  <tr>
    <td>{rank}</td>
    <td>{name}</td>
    <td className="right">{votes}</td>
  </tr>
);
