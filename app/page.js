export default function Home() {
  // ---- fake data for now ----
  const gameDate = "Oct 26, 2025";

  const players = [
    {
      owner: "Jon",
      name: "Nikola Jokić",
      team: "DEN",
      lastGame: {
        pts: 28,
        reb: 14,
        ast: 9,
        result: "W 114–108 vs PHX",
        gameScore: 27.6,
      },
      season: {
        pts: 27.1,
        reb: 12.4,
        ast: 9.0,
        stl: 1.3,
        blk: 0.8,
        fgPct: 0.614,
        threePct: 0.333,
        wins: 4,
      },
      crownLastGame: false,
    },
    {
      owner: "Travis",
      name: "Luka Dončić",
      team: "LAL",
      lastGame: {
        pts: 35,
        reb: 7,
        ast: 12,
        result: "L 120–125 vs MIN",
        gameScore: 31.4,
      },
      season: {
        pts: 32.5,
        reb: 8.1,
        ast: 10.2,
        stl: 1.5,
        blk: 0.4,
        fgPct: 0.514,
        threePct: 0.377,
        wins: 6,
      },
      crownLastGame: true,
    },
    {
      owner: "Kyle",
      name: "Victor Wembanyama",
      team: "SAS",
      lastGame: {
        pts: 22,
        reb: 10,
        ast: 2,
        result: "W 101–93 vs HOU",
        gameScore: 25.0,
      },
      season: {
        pts: 21.4,
        reb: 10.7,
        ast: 3.8,
        stl: 1.2,
        blk: 3.1,
        fgPct: 0.478,
        threePct: 0.298,
        wins: 2,
      },
      crownLastGame: false,
    },
  ];

  // who won the last game?
  const lastGameWinner = players.reduce((best, p) => {
    if (!best) return p;
    return p.lastGame.gameScore > best.lastGame.gameScore ? p : best;
  }, null);

  return (
    <div
      style={{
        color: "white",
        backgroundColor: "#0f172a",
        minHeight: "100vh",
        padding: "2rem",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Inter", Roboto, sans-serif',
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}
      <header style={{ marginBottom: "2rem", textAlign: "center" }}>
        <div style={{ fontSize: "1rem", fontWeight: 700 }}>
          MVP BET TRACKER
        </div>
        <div style={{ fontSize: ".8rem", color: "#94a3b8", marginTop: "0.25rem" }}>
          2025–26 Season
        </div>
        <div
          style={{
            fontSize: ".7rem",
            color: "#64748b",
            marginTop: ".75rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: ".4rem",
            lineHeight: 1.4,
          }}
        >
          <span>
            <strong>Jon</strong>: Jokić (DEN)
          </span>
          <span>•</span>
          <span>
            <strong>Travis</strong>: Luka (LAL)
          </span>
          <span>•</span>
          <span>
            <strong>Kyle</strong>: Wemby (SAS)
          </span>
        </div>
      </header>

      {/* LAST GAME CARD */}
      <section
        style={{
          backgroundColor: "#1e293b",
          border: "1px solid #334155",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            marginBottom: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>Last Game</div>
          <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>{gameDate}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {players.map((p) => (
            <div
              key={p.name}
              style={{
                backgroundColor: "#0f172a",
                border: "1px solid " + (p.crownLastGame ? "#eab308" : "#334155"),
                boxShadow: p.crownLastGame
                  ? "0 0 12px rgba(234,179,8,0.4)"
                  : "none",
                borderRadius: "12px",
                padding: "12px",
              }}
            >
              {/* name row */}
              <div style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    lineHeight: 1.2,
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                    {p.name}
                  </div>
                  {p.crownLastGame && <div>🏆</div>}
                </div>
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: "#94a3b8",
                    fontWeight: 500,
                    marginTop: "2px",
                  }}
                >
                  {p.owner} • {p.team}
                </div>
              </div>

              {/* stat line */}
              <div style={{ marginBottom: "6px" }}>
                <div
                  style={{
                    color: "white",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                >
                  {p.lastGame.pts} pts • {p.lastGame.reb} reb • {p.lastGame.ast} ast
                </div>
                <div
                  style={{
                    color: "#64748b",
                    fontSize: "0.7rem",
                    fontWeight: 500,
                    marginTop: "2px",
                  }}
                >
                  {p.lastGame.result}
                </div>
              </div>

              {/* game score */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.7rem",
                  lineHeight: 1.2,
                }}
              >
                <span style={{ color: "#64748b", fontWeight: 500 }}>
                  Game Score
                </span>
                <span style={{ color: "white", fontWeight: 600 }}>
                  {p.lastGame.gameScore.toFixed(1)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* winner callout */}
        <div
          style={{
            marginTop: "16px",
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "#eab308",
          }}
        >
          Last Game Winner:{" "}
          <span style={{ color: "#eab308" }}>
            {lastGameWinner.name} ({lastGameWinner.owner})
          </span>
        </div>
        <div
          style={{
            marginTop: "4px",
            fontSize: "0.7rem",
            color: "#64748b",
            fontWeight: 500,
          }}
        >
          He cooked. Respect it.
        </div>
      </section>

      {/* SEASON AVERAGES */}
      <section
        style={{
          backgroundColor: "#1e293b",
          border: "1px solid #334155",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            marginBottom: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>
            Season Averages
          </div>
          <div style={{ fontSize: "0.7rem", color: "#94a3b8" }}>so far</div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "0.7rem",
              minWidth: "500px",
            }}
          >
            <thead>
              <tr>
                <th style={thStyle}>Player</th>
                <th style={thStyle}>PTS</th>
                <th style={thStyle}>REB</th>
                <th style={thStyle}>AST</th>
                <th style={thStyle}>STL</th>
                <th style={thStyle}>BLK</th>
                <th style={thStyle}>FG%</th>
                <th style={thStyle}>3PT%</th>
                <th style={thStyle}>Wins 🏆</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.name}>
                  <td style={tdStyle}>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "white", lineHeight: 1.2 }}>
                      {p.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        fontWeight: 500,
                        color: "#64748b",
                        lineHeight: 1.2,
                        marginTop: "2px",
                      }}
                    >
                      {p.owner} / {p.team}
                    </div>
                  </td>
                  <td style={tdStyle}>{p.season.pts.toFixed(1)}</td>
                  <td style={tdStyle}>{p.season.reb.toFixed(1)}</td>
                  <td style={tdStyle}>{p.season.ast.toFixed(1)}</td>
                  <td style={tdStyle}>{p.season.stl.toFixed(1)}</td>
                  <td style={tdStyle}>{p.season.blk.toFixed(1)}</td>
                  <td style={tdStyle}>
                    {(p.season.fgPct * 100).toFixed(1)}%
                  </td>
                  <td style={tdStyle}>
                    {(p.season.threePct * 100).toFixed(1)}%
                  </td>
                  <td style={{ ...tdStyle, color: "#eab308", fontWeight: 600 }}>
                    {p.season.wins}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          style={{
            marginTop: "12px",
            fontSize: "0.7rem",
            color: "#64748b",
            fontWeight: 500,
            lineHeight: 1.4,
          }}
        >
          Wins 🏆 = how many nights that player had the top Game Score. Ties count
          for both players.
        </div>
      </section>

      {/* TALK OF THE NIGHT */}
      <section
        style={{
          backgroundColor: "#0f172a",
          border: "1px solid #334155",
          borderRadius: "16px",
          padding: "16px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "white",
            marginBottom: "8px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          Talk of the Night 🔥
        </div>
        <blockquote
          style={{
            color: "#94a3b8",
            fontSize: "0.8rem",
            fontStyle: "italic",
            fontWeight: 500,
            lineHeight: 1.4,
            margin: 0,
          }}
        >
          “Kyle said ‘Wemby is the future’ and then Luka casually dropped 35 in a
          loss because the Lakers forgot to guard anyone. This is art.”
        </blockquote>
      </section>
    </div>
  );
}

// table header cell style
const thStyle = {
  textAlign: "left",
  fontWeight: 600,
  color: "#94a3b8",
  padding: "8px 8px",
  borderBottom: "1px solid #334155",
  whiteSpace: "nowrap",
  fontSize: "0.7rem",
  lineHeight: 1.2,
};

// table data cell style
const tdStyle = {
  color: "white",
  fontWeight: 500,
  padding: "10px 8px",
  borderBottom: "1px solid #334155",
  verticalAlign: "top",
  lineHeight: 1.4,
  fontSize: "0.75rem",
};