function voltarPagina() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
}

const dadosGeneros = {
  classic: {
    tag: "Anos 60 & 70",
    titulo: "Classic & Hard Rock",
    desc: "Vertente estrutural do rock que combina guitarras com overdrive ou distorção moderada a pesada, solos melódicos, linhas de baixo presentes e baterias firmes. Abrange tanto composições elaboradas de estúdio quanto hinos diretos de grande impacto ao vivo.",
    musicas: [
      { nome: "Stairway to Heaven — Led Zeppelin", info: "Classic Rock • 1971", videoId: "video-stairway" },
      { nome: "Bohemian Rhapsody — Queen", info: "Classic Rock • 1975", videoId: "video-bohemian" },
      { nome: "Back in Black — AC/DC", info: "Hard Rock • 1980", videoId: "video-backinblack" },
      { nome: "Smoke on the Water — Deep Purple", info: "Hard Rock • 1972", videoId: "video-smoke" }
    ]
  },
  metal: {
    tag: "Peso, Riffs e Intensidade",
    titulo: "Heavy & Thrash Metal",
    desc: "Estilo que amplificou o peso do rock com guitarras mais saturadas, afinações graves ou ataques rítmicos agressivos, bateria intensa e temáticas que vão do sombrio ao épico e crítico. No thrash metal, o andamento ganha velocidade e precisão rítmica ainda maiores.",
    musicas: [
      { nome: "Paranoid — Black Sabbath", info: "Heavy Metal • 1970", videoId: "video-paranoid" },
      { nome: "Master of Puppets — Metallica", info: "Thrash Metal • 1986", videoId: "video-master" }
    ]
  },
  grunge: {
    tag: "Anos 90 • Seattle",
    titulo: "Grunge",
    desc: "Movimento surgido no noroeste dos Estados Unidos no fim dos anos 1980 e início dos anos 1990, unindo a energia crua do punk ao peso do rock e do metal. Caracteriza-se pela alternância de dinâmica entre versos contidos e refrões explosivos e por letras diretas e introspectivas.",
    musicas: [
      { nome: "Smells Like Teen Spirit — Nirvana", info: "Grunge • 1991", videoId: "video-teen-spirit" }
    ]
  },
  punk: {
    tag: "Velocidade e Atitude",
    titulo: "Punk Rock",
    desc: "Gênero marcado por músicas curtas, andamentos acelerados, estruturas diretas baseadas em acordes simples e energia imediata. Prioriza a urgência da execução e a independência criativa em relação a produções excessivamente complexas.",
    musicas: [
      { nome: "Blitzkrieg Bop — Ramones", info: "Punk Rock • 1976", videoId: "video-blitzkrieg" }
    ]
  },
  prog: {
    tag: "Arranjos, Conceito e Experimentação",
    titulo: "Rock Progressivo",
    desc: "Vertente que expandiu a forma tradicional da canção ao explorar composições longas, variações rítmicas e de compasso, teclados e sintetizadores, passagens instrumentais e álbuns conceituais com narrativa ou temática unificada.",
    musicas: [
      { nome: "Comfortably Numb — Pink Floyd", info: "Rock Progressivo • 1979", videoId: "video-comfortably" }
    ]
  },
  alternativo: {
    tag: "Cenas Independentes & Britpop",
    titulo: "Rock Alternativo & Britpop",
    desc: "Engloba vertentes fora do padrão comercial tradicional que ganharam força por meio de cenas independentes, rádios alternativas e identidades próprias, incluindo o britpop dos anos 1990, com refrões marcantes e forte diálogo com a tradição do rock britânico.",
    musicas: [
      { nome: "Wonderwall — Oasis", info: "Britpop / Alternativo • 1995", videoId: "video-wonderwall" }
    ]
  },
  nacional: {
    tag: "Brasil",
    titulo: "Rock Nacional",
    desc: "Conjunto de bandas e artistas brasileiros que adaptaram e reinventaram o rock em português, abordando experiências urbanas, questões sociais, poética própria e diferentes influências do pop, do pós-punk e do metal.",
    musicas: [
      { nome: "Tempo Perdido — Legião Urbana", info: "Rock Nacional • 1986", videoId: "video-tempo-perdido" },
      { nome: "Roots Bloody Roots — Sepultura", info: "Metal Brasileiro • 1996", videoId: "video-roots" }
    ]
  }
};

function selecionarGenero(chave, botao) {
  const info = dadosGeneros[chave];
  const listaEl = document.getElementById("genero-musicas");
  if (!info || !listaEl) return;

  if (botao) {
    document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
    botao.classList.add("active");
  }

  document.getElementById("genero-tag").textContent = info.tag;
  document.getElementById("genero-titulo").textContent = info.titulo;
  document.getElementById("genero-desc").textContent = info.desc;

  listaEl.innerHTML = info.musicas.map(m => `
    <li class="musica-item">
      <div class="musica-info">
        <h4>${m.nome}</h4>
        <span>${m.info}</span>
      </div>
      <a href="videos.html?video=${encodeURIComponent(m.videoId)}#${m.videoId}" class="btn-primary">
        Ver Vídeo da Música →
      </a>
    </li>
  `).join("");
}

function filtrarBandas() {
  const input = document.getElementById("busca-banda");
  if (!input) return;
  const termo = input.value.trim().toLowerCase();
  document.querySelectorAll(".banda-card").forEach(card => {
    const corresponde = card.textContent.toLowerCase().includes(termo);
    card.style.display = corresponde ? "flex" : "none";
  });
}

function destacarVideoDaUrl() {
  if (!document.querySelector(".video-grid")) return;
  const params = new URLSearchParams(window.location.search);
  const videoId = params.get("video") || window.location.hash.replace("#", "");
  if (!videoId) return;

  const alvo = document.getElementById(videoId);
  if (alvo) {
    document.querySelectorAll(".video-card").forEach(card => card.classList.remove("destaque-video"));
    alvo.classList.add("destaque-video");
    alvo.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

if (document.getElementById("genero-musicas")) {
  selecionarGenero("classic", document.querySelector(".pill.active"));
}

destacarVideoDaUrl();