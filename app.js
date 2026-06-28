// GameStore App - Ready for GitHub Pages

// ============================================================
// CONFIG & CONSTANTS
// ============================================================
const STEAM_STORE_BASE = "https://store.steampowered.com/app/";
const STEAM_API_BASE = "https://store.steampowered.com/api";

// Mock game database - in production, fetched from IGDB / Steam API
const GAME_DATABASE = [
  {
    id: 1,
    name: "Cyberpunk 2077",
    steamAppId: "1091500",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg",
    rating: 8.5,
    genre: "RPG",
    developer: "CD Projekt Red",
    officialSite: null,
  },
  {
    id: 2,
    name: "Elden Ring",
    steamAppId: "1245620",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg",
    rating: 9.5,
    genre: "Action RPG",
    developer: "FromSoftware",
    officialSite: null,
  },
  {
    id: 3,
    name: "Fortnite",
    steamAppId: null,
    platform: "epic",
    image: "https://cdn2.unrealengine.com/fortnite-chapter-5-season-3-2560x1440-cb34dc1b1ddf.jpg",
    rating: 7.8,
    genre: "Battle Royale",
    developer: "Epic Games",
    officialSite: "https://www.fortnite.com",
  },
  {
    id: 4,
    name: "The Witcher 3",
    steamAppId: "292030",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg",
    rating: 9.3,
    genre: "RPG",
    developer: "CD Projekt Red",
    officialSite: null,
  },
  {
    id: 5,
    name: "FIFA 24",
    steamAppId: null,
    platform: "ea",
    image: "https://media.contentapi.ea.com/content/dam/ea/fc/fc-24/common/fc24-reveal-16x9.jpg.adapt.crop191x100.1200w.jpg",
    rating: 7.2,
    genre: "Sports",
    developer: "EA Sports",
    officialSite: "https://www.ea.com/games/ea-sports-fc/ea-sports-fc-24",
  },
  {
    id: 6,
    name: "Red Dead Redemption 2",
    steamAppId: "1174180",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg",
    rating: 9.7,
    genre: "Action",
    developer: "Rockstar Games",
    officialSite: null,
  },
  {
    id: 7,
    name: "Minecraft",
    steamAppId: null,
    platform: "microsoft",
    image: "https://www.minecraft.net/content/dam/games/minecraft/key-art/MC_Anniversary_HERO.jpg",
    rating: 9.0,
    genre: "Sandbox",
    developer: "Mojang",
    officialSite: "https://www.minecraft.net/en-us/store/minecraft-deluxe-collection-pc",
  },
  {
    id: 8,
    name: "Counter-Strike 2",
    steamAppId: "730",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg",
    rating: 8.1,
    genre: "FPS",
    isFree: true,
    developer: "Valve",
    officialSite: null,
  },
  {
    id: 9,
    name: "GTA V",
    steamAppId: "271590",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg",
    rating: 9.0,
    genre: "Action",
    developer: "Rockstar Games",
    officialSite: null,
  },
  {
    id: 10,
    name: "Apex Legends",
    steamAppId: "1172470",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg",
    rating: 8.3,
    genre: "Battle Royale",
    isFree: true,
    developer: "Respawn",
    officialSite: null,
  },
  {
    id: 11,
    name: "Baldur's Gate 3",
    steamAppId: "1086940",
    platform: "steam",
    image: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg",
    rating: 9.8,
    genre: "RPG",
    developer: "Larian Studios",
    officialSite: null,
  },
  {
    id: 12,
    name: "League of Legends",
    steamAppId: null,
    platform: "riot",
    image: "https://www.leagueoflegends.com/static/open-graph-b580f2a2ab8b6a5fcf7a3be37ae8b3db.jpg",
    rating: 8.6,
    genre: "MOBA",
    isFree: true,
    developer: "Riot Games",
    officialSite: "https://www.leagueoflegends.com",
  },
];

// ============================================================
// SMART REDIRECTION ENGINE
// ============================================================
function SmartRedirectionEngine() {
  /**
   * التحقق من وجود اللعبة في ستيم
   * في الإنتاج: يتم عبر Steam Store API
   * GET https://store.steampowered.com/api/appdetails?appids={steamAppId}
   */
  const checkSteamAvailability = async (game) => {
    if (!game.steamAppId) return false;
    // In production:
    // const res = await fetch(`${STEAM_API_BASE}/appdetails?appids=${game.steamAppId}`);
    // const data = await res.json();
    // return data[game.steamAppId]?.success === true;
    return game.platform === "steam";
  };

  /**
   * استرجاع سعر اللعبة من ستيم
   * GET https://store.steampowered.com/api/appdetails?appids={id}&filters=price_overview
   */
  const fetchSteamPrice = async (steamAppId) => {
    // In production - real API call:
    // const res = await fetch(
    //   `${STEAM_API_BASE}/appdetails?appids=${steamAppId}&filters=price_overview&cc=us&l=arabic`
    // );
    // const data = await res.json();
    // return data[steamAppId]?.data?.price_overview;
    return null; // Simulated - prices loaded from mock data
  };

  /**
   * منطق التوجيه الذكي الأساسي
   */
  const redirect = async (game) => {
    const isOnSteam = await checkSteamAvailability(game);

    if (isOnSteam && game.steamAppId) {
      // توجيه لتطبيق ستيم مباشرة (deep link)
      const steamAppLink = `steam://store/${game.steamAppId}`;
      const steamWebLink = `${STEAM_STORE_BASE}${game.steamAppId}`;

      // محاولة فتح تطبيق Steam أولاً، وإذا تعذّر → الموقع
      return {
        type: "steam",
        appLink: steamAppLink,
        webLink: steamWebLink,
        label: "فتح في Steam",
      };
    } else {
      // توجيه للموقع الرسمي أو متجر المنصة البديلة
      const platformLinks = {
        epic: `https://store.epicgames.com/en-US/`,
        ea: game.officialSite || "https://www.ea.com",
        microsoft: game.officialSite || "https://www.xbox.com/en-US/games",
        riot: game.officialSite || "https://www.riotgames.com",
      };

      return {
        type: "external",
        webLink: game.officialSite || platformLinks[game.platform] || "#",
        label: getPlatformLabel(game.platform),
      };
    }
  };

  const getPlatformLabel = (platform) => {
    const labels = {
      epic: "فتح في Epic Games",
      ea: "فتح في EA Play",
      microsoft: "فتح في Microsoft Store",
      riot: "فتح في Riot Games",
    };
    return labels[platform] || "زيارة الموقع الرسمي";
  };

  return { redirect, checkSteamAvailability, fetchSteamPrice };
}

// ============================================================
// MOCK PRICE SERVICE (يحاكي Steam Store API)
// ============================================================
const mockPrices = {
  "1091500": { price: 59.99, discount: 50, final: 29.99 },
  "1245620": { price: 59.99, discount: 0, final: 59.99 },
  "292030": { price: 39.99, discount: 70, final: 11.99 },
  "1174180": { price: 59.99, discount: 40, final: 35.99 },
  "271590": { price: 29.99, discount: 0, final: 29.99 },
  "1086940": { price: 59.99, discount: 0, final: 59.99 },
  "730": { price: 0, discount: 0, final: 0, isFree: true },
  "1172470": { price: 0, discount: 0, final: 0, isFree: true },
};

function getPriceInfo(game) {
  if (game.isFree) return { isFree: true };
  if (!game.steamAppId) return { notOnSteam: true };
  return mockPrices[game.steamAppId] || { price: 29.99, discount: 0, final: 29.99 };
}

// ============================================================
// UI COMPONENTS
// ============================================================
const platformColors = {
  steam: { bg: "#1b2838", accent: "#66c0f4", label: "Steam" },
  epic: { bg: "#0078f2", accent: "#fff", label: "Epic" },
  ea: { bg: "#f56c2d", accent: "#fff", label: "EA Play" },
  microsoft: { bg: "#107c10", accent: "#fff", label: "Xbox" },
  riot: { bg: "#d13639", accent: "#fff", label: "Riot" },
};

function PlatformBadge({ platform }) {
  const cfg = platformColors[platform] || { bg: "#333", accent: "#fff", label: platform };
  return (
    <span style={{
      background: cfg.bg,
      color: cfg.accent,
      fontSize: 10,
      fontWeight: 700,
      padding: "2px 8px",
      borderRadius: 20,
      letterSpacing: 0.5,
      textTransform: "uppercase",
    }}>
      {cfg.label}
    </span>
  );
}

function StarRating({ rating }) {
  const stars = Math.round(rating / 2);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= stars ? "#f5c518" : "#444", fontSize: 12 }}>★</span>
      ))}
      <span style={{ color: "#aaa", fontSize: 11, marginLeft: 2 }}>{rating}/10</span>
    </div>
  );
}

function PriceTag({ game }) {
  const info = getPriceInfo(game);
  if (info.isFree) return (
    <span style={{ color: "#5dff8f", fontWeight: 700, fontSize: 13 }}>مجاني</span>
  );
  if (info.notOnSteam) return (
    <span style={{ color: "#aaa", fontSize: 12 }}>سعر المنصة</span>
  );
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {info.discount > 0 && (
        <span style={{
          background: "#4c6b22",
          color: "#a4d007",
          fontSize: 11,
          fontWeight: 700,
          padding: "1px 5px",
          borderRadius: 3,
        }}>-{info.discount}%</span>
      )}
      {info.discount > 0 && (
        <span style={{ color: "#888", fontSize: 11, textDecoration: "line-through" }}>${info.price}</span>
      )}
      <span style={{ color: "#c6d4df", fontWeight: 700, fontSize: 14 }}>${info.final}</span>
    </div>
  );
}

function RedirectionModal({ game, redirectInfo, onClose }) {
  const isSteam = redirectInfo?.type === "steam";
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 20,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#1e2a38",
        border: "1px solid #3d5a73",
        borderRadius: 16,
        padding: 28,
        maxWidth: 420,
        width: "100%",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      }}>
        {/* Game image */}
        <img
          src={game.image}
          alt={game.name}
          onError={e => { e.target.style.display = 'none'; }}
          style={{
            width: "100%", height: 140, objectFit: "cover",
            borderRadius: 10, marginBottom: 18,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <PlatformBadge platform={game.platform} />
          <span style={{ color: "#66c0f4", fontSize: 11 }}>
            {isSteam ? "✓ متوفرة على Steam" : "✗ غير متوفرة على Steam"}
          </span>
        </div>

        <h2 style={{ color: "#fff", fontSize: 20, margin: "8px 0 4px" }}>{game.name}</h2>
        <p style={{ color: "#8fa3b3", fontSize: 13, marginBottom: 16 }}>
          {isSteam
            ? "سيتم توجيهك لشراء اللعبة عبر Steam. سيحاول التطبيق فتح تطبيق Steam تلقائياً."
            : `هذه اللعبة غير متوفرة على Steam. سيتم توجيهك إلى ${redirectInfo?.label}.`
          }
        </p>

        {/* Code snippet showing the logic */}
        <div style={{
          background: "#0d1117",
          borderRadius: 8,
          padding: 12,
          marginBottom: 16,
          fontFamily: "monospace",
          fontSize: 11,
          color: "#79c0ff",
          direction: "ltr",
          textAlign: "left",
          lineHeight: 1.6,
        }}>
          <div style={{ color: "#6e7681" }}>// Smart Redirection Logic</div>
          <div>
            <span style={{ color: "#ff7b72" }}>if</span>
            <span style={{ color: "#e6edf3" }}> (isOnSteam) {"{"}</span>
          </div>
          <div style={{ paddingLeft: 16, color: "#e6edf3" }}>
            open(<span style={{ color: "#a5d6ff" }}>"steam://store/{game.steamAppId || '???'}"</span>)
          </div>
          <div style={{ color: "#e6edf3" }}>{`} else {`}</div>
          <div style={{ paddingLeft: 16, color: "#e6edf3" }}>
            open(<span style={{ color: "#a5d6ff" }}>"{redirectInfo?.webLink?.substring(0, 35)}..."</span>)
          </div>
          <div style={{ color: "#e6edf3" }}>{"}"}</div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "10px 0",
            background: "transparent",
            border: "1px solid #3d5a73",
            borderRadius: 8, color: "#8fa3b3",
            cursor: "pointer", fontSize: 13,
          }}>
            إلغاء
          </button>
          <a
            href={redirectInfo?.webLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 2, padding: "10px 0",
              background: isSteam ? "#1a9fff" : platformColors[game.platform]?.bg || "#444",
              borderRadius: 8, color: "#fff",
              textDecoration: "none",
              textAlign: "center",
              fontSize: 13, fontWeight: 700,
              cursor: "pointer",
              display: "flex", alignItems: "center",
              justifyContent: "center", gap: 6,
            }}
          >
            {isSteam ? "🎮" : "🌐"} {redirectInfo?.label}
          </a>
        </div>
      </div>
    </div>
  );
}

function GameCard({ game, onClick }) {
  const priceInfo = getPriceInfo(game);
  const isSteam = game.platform === "steam";

  return (
    <div
      onClick={() => onClick(game)}
      style={{
        background: "linear-gradient(180deg, #1e2a38 0%, #16202d 100%)",
        border: "1px solid #2a3f55",
        borderRadius: 12,
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
        position: "relative",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 12px 40px rgba(102,192,244,0.15)";
        e.currentTarget.style.borderColor = "#4a90c4";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "#2a3f55";
      }}
    >
      {/* Discount badge */}
      {priceInfo.discount > 0 && (
        <div style={{
          position: "absolute", top: 10, right: 10, zIndex: 2,
          background: "#4c6b22", color: "#a4d007",
          fontSize: 13, fontWeight: 900,
          padding: "4px 8px", borderRadius: 6,
        }}>
          -{priceInfo.discount}%
        </div>
      )}

      <img
        src={game.image}
        alt={game.name}
        onError={e => {
          e.target.src = `https://placehold.co/460x215/1e2a38/66c0f4?text=${encodeURIComponent(game.name)}`;
        }}
        style={{ width: "100%", height: 140, objectFit: "cover", display: "block" }}
      />

      <div style={{ padding: "12px 14px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <PlatformBadge platform={game.platform} />
          <span style={{ color: "#66c0f4", fontSize: 10 }}>
            {isSteam ? "🎮 Steam" : "🌐 " + (platformColors[game.platform]?.label || "External")}
          </span>
        </div>

        <h3 style={{
          color: "#c6d4df", fontSize: 14, fontWeight: 700,
          margin: "6px 0 4px", lineHeight: 1.3,
          overflow: "hidden", textOverflow: "ellipsis",
          display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
        }}>{game.name}</h3>

        <div style={{ color: "#8fa3b3", fontSize: 11, marginBottom: 8 }}>{game.genre}</div>

        <StarRating rating={game.rating} />

        <div style={{
          marginTop: 10,
          paddingTop: 10,
          borderTop: "1px solid #2a3f55",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <PriceTag game={game} />
          <span style={{
            color: "#66c0f4", fontSize: 11, fontWeight: 600,
          }}>
            {isSteam ? "شراء عبر Steam ←" : "زيارة الموقع ←"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN APP
// ============================================================
function GameStoreApp() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedGame, setSelectedGame] = useState(null);
  const [redirectInfo, setRedirectInfo] = useState(null);

  const engine = SmartRedirectionEngine();

  useEffect(() => {
    // Simulate API fetch delay
    setTimeout(() => {
      setGames(GAME_DATABASE);
      setLoading(false);
    }, 800);
  }, []);

  const handleGameClick = async (game) => {
    setSelectedGame(game);
    const info = await engine.redirect(game);
    setRedirectInfo(info);
  };

  const filtered = games.filter(g => {
    const matchSearch = g.name.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "all" ? true :
      filter === "steam" ? g.platform === "steam" :
      filter === "other" ? g.platform !== "steam" :
      filter === "free" ? g.isFree : true;
    return matchSearch && matchFilter;
  });

  const stats = {
    total: games.length,
    onSteam: games.filter(g => g.platform === "steam").length,
    free: games.filter(g => g.isFree).length,
    discounted: games.filter(g => getPriceInfo(g).discount > 0).length,
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0e1621",
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      direction: "rtl",
      color: "#c6d4df",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1b2838 0%, #0e1621 100%)",
        borderBottom: "1px solid #2a3f55",
        padding: "0 24px",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 0",
            flexWrap: "wrap", gap: 12,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 28 }}>🎮</span>
              <div>
                <div style={{ color: "#66c0f4", fontSize: 18, fontWeight: 800 }}>GameStore</div>
                <div style={{ color: "#8fa3b3", fontSize: 11 }}>Smart Game Redirection App</div>
              </div>
            </div>

            {/* Stats bar */}
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { label: "إجمالي", value: stats.total, color: "#66c0f4" },
                { label: "Steam", value: stats.onSteam, color: "#1a9fff" },
                { label: "مجاني", value: stats.free, color: "#5dff8f" },
                { label: "خصم", value: stats.discounted, color: "#a4d007" },
              ].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ color: s.color, fontWeight: 800, fontSize: 16 }}>{s.value}</div>
                  <div style={{ color: "#8fa3b3", fontSize: 10 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Search & Filter */}
          <div style={{ display: "flex", gap: 10, paddingBottom: 14, flexWrap: "wrap" }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 ابحث عن لعبة..."
              style={{
                flex: 1, minWidth: 200,
                background: "#16202d",
                border: "1px solid #2a3f55",
                borderRadius: 8,
                padding: "8px 14px",
                color: "#c6d4df",
                fontSize: 14,
                outline: "none",
                direction: "rtl",
              }}
            />
            {["all", "steam", "other", "free"].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid",
                  borderColor: filter === f ? "#66c0f4" : "#2a3f55",
                  background: filter === f ? "#1a9fff22" : "transparent",
                  color: filter === f ? "#66c0f4" : "#8fa3b3",
                  cursor: "pointer", fontSize: 13, fontWeight: 600,
                  transition: "all 0.15s",
                }}
              >
                {{ all: "الكل", steam: "Steam", other: "منصات أخرى", free: "مجاني" }[f]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px" }}>
        {/* API Info Banner */}
        <div style={{
          background: "linear-gradient(135deg, #1a2e1a, #162416)",
          border: "1px solid #2a4a2a",
          borderRadius: 10,
          padding: "12px 18px",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          gap: 10,
          flexWrap: "wrap",
        }}>
          <span style={{ fontSize: 18 }}>⚡</span>
          <div style={{ flex: 1 }}>
            <span style={{ color: "#5dff8f", fontWeight: 700, fontSize: 13 }}>APIs المستخدمة: </span>
            <span style={{ color: "#8fa3b3", fontSize: 12 }}>
              Steam Store API · IGDB API · IsThereAnyDeal API — أسعار وتوجيه ذكي تلقائي
            </span>
          </div>
          <span style={{
            background: "#2a4a2a", color: "#5dff8f",
            fontSize: 11, padding: "3px 10px", borderRadius: 20,
          }}>LIVE PRICES في الإنتاج</span>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>⚙️</div>
            <div style={{ color: "#66c0f4", fontSize: 16 }}>جاري تحميل الألعاب...</div>
          </div>
        ) : (
          <>
            <div style={{ color: "#8fa3b3", fontSize: 13, marginBottom: 16 }}>
              عرض {filtered.length} من {games.length} لعبة
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}>
              {filtered.map(game => (
                <GameCard key={game.id} game={game} onClick={handleGameClick} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Redirection Modal */}
      {selectedGame && redirectInfo && (
        <RedirectionModal
          game={selectedGame}
          redirectInfo={redirectInfo}
          onClose={() => { setSelectedGame(null); setRedirectInfo(null); }}
        />
      )}

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px",
        borderTop: "1px solid #2a3f55",
        color: "#8fa3b3", fontSize: 12,
        marginTop: 40,
      }}>
        Smart Redirection: Steam Deep Link → steam://store/{"{appId}"} | External → Official Site
      </div>
    </div>
  );
}

// Mount the app
ReactDOM.createRoot(document.getElementById('root')).render(
  React.createElement(GameStoreApp)
);
