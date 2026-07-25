/* ══════════════════════════════
   DATA
══════════════════════════════ */
const data = {
  '1M': {
    monthly: { labels: ['W1','W2','W3','W4'], streams: [1200,1850,1400,2100], minutes: [280,420,330,490] },
    hourly:  [10,5,3,2,2,4,15,42,38,30,28,35,50,45,60,72,80,95,110,100,88,70,45,22],
    genre:   [{l:'Pop',v:32,c:'#ff5fa0'},{l:'R&B',v:22,c:'#b45eff'},{l:'Hip-Hop',v:18,c:'#f7e44b'},{l:'Electronic',v:14,c:'#00e5ff'},{l:'Rock',v:9,c:'#ff7c3a'},{l:'Other',v:5,c:'#3dffb0'}],
    mood:    [{l:'Energy',v:78,c:'#ff5fa0'},{l:'Danceability',v:85,c:'#f7e44b'},{l:'Valence',v:62,c:'#3dffb0'},{l:'Tempo',v:70,c:'#00e5ff'},{l:'Acousticness',v:35,c:'#b45eff'},{l:'Liveness',v:42,c:'#ff7c3a'}],
    tracks:  [
      {name:'Blinding Lights',artist:'The Weeknd',plays:247,icon:'🌙',pct:100},
      {name:'As It Was',artist:'Harry Styles',plays:198,icon:'🌊',pct:80},
      {name:'Levitating',artist:'Dua Lipa',plays:176,icon:'⚡',pct:71},
      {name:'Stay',artist:'The Kid LAROI',plays:154,icon:'🔥',pct:62},
      {name:'Peaches',artist:'Justin Bieber',plays:132,icon:'🍑',pct:53},
      {name:'good 4 u',artist:'Olivia Rodrigo',plays:118,icon:'💜',pct:48},
    ],
    albums:  [
      {name:'After Hours',artist:'The Weeknd',plays:412,emoji:'🌙',bg:'#2d1b33'},
      {name:'Future Nostalgia',artist:'Dua Lipa',plays:334,emoji:'⚡',bg:'#1a2b3c'},
      {name:'Fine Line',artist:'Harry Styles',plays:290,emoji:'🌊',bg:'#1a3322'},
      {name:'SOUR',artist:'Olivia Rodrigo',plays:244,emoji:'💜',bg:'#1f1a33'},
      {name:'Justice',artist:'Justin Bieber',plays:198,emoji:'✨',bg:'#2b2a1a'},
    ],
  },
  '3M': {
    monthly: { labels: ['Jan','Feb','Mar'], streams: [7200,8500,8681], minutes: [1680,1980,2100] },
    hourly:  [8,4,2,2,1,3,12,38,34,28,25,32,46,41,56,68,76,90,104,96,84,66,42,18],
    genre:   [{l:'Pop',v:30,c:'#ff5fa0'},{l:'R&B',v:24,c:'#b45eff'},{l:'Hip-Hop',v:20,c:'#f7e44b'},{l:'Electronic',v:12,c:'#00e5ff'},{l:'Rock',v:10,c:'#ff7c3a'},{l:'Other',v:4,c:'#3dffb0'}],
    mood:    [{l:'Energy',v:74,c:'#ff5fa0'},{l:'Danceability',v:82,c:'#f7e44b'},{l:'Valence',v:65,c:'#3dffb0'},{l:'Tempo',v:68,c:'#00e5ff'},{l:'Acousticness',v:38,c:'#b45eff'},{l:'Liveness',v:44,c:'#ff7c3a'}],
    tracks:  [
      {name:'Blinding Lights',artist:'The Weeknd',plays:847,icon:'🌙',pct:100},
      {name:'As It Was',artist:'Harry Styles',plays:712,icon:'🌊',pct:84},
      {name:'Levitating',artist:'Dua Lipa',plays:634,icon:'⚡',pct:75},
      {name:'Stay',artist:'The Kid LAROI',plays:521,icon:'🔥',pct:62},
      {name:'Peaches',artist:'Justin Bieber',plays:480,icon:'🍑',pct:57},
      {name:'good 4 u',artist:'Olivia Rodrigo',plays:398,icon:'💜',pct:47},
    ],
    albums:  [
      {name:'After Hours',artist:'The Weeknd',plays:1420,emoji:'🌙',bg:'#2d1b33'},
      {name:'Future Nostalgia',artist:'Dua Lipa',plays:1180,emoji:'⚡',bg:'#1a2b3c'},
      {name:'Fine Line',artist:'Harry Styles',plays:980,emoji:'🌊',bg:'#1a3322'},
      {name:'SOUR',artist:'Olivia Rodrigo',plays:834,emoji:'💜',bg:'#1f1a33'},
      {name:'Justice',artist:'Justin Bieber',plays:720,emoji:'✨',bg:'#2b2a1a'},
    ],
  },
  '6M': {
    monthly: { labels: ['Oct','Nov','Dec','Jan','Feb','Mar'], streams: [6200,6800,7100,7200,8500,8681], minutes: [1450,1580,1650,1680,1980,2100] },
    hourly:  [7,3,2,1,1,3,10,35,30,25,22,30,44,38,52,64,72,86,100,92,80,62,38,15],
    genre:   [{l:'Pop',v:28,c:'#ff5fa0'},{l:'R&B',v:25,c:'#b45eff'},{l:'Hip-Hop',v:22,c:'#f7e44b'},{l:'Electronic',v:13,c:'#00e5ff'},{l:'Rock',v:8,c:'#ff7c3a'},{l:'Other',v:4,c:'#3dffb0'}],
    mood:    [{l:'Energy',v:71,c:'#ff5fa0'},{l:'Danceability',v:79,c:'#f7e44b'},{l:'Valence',v:60,c:'#3dffb0'},{l:'Tempo',v:66,c:'#00e5ff'},{l:'Acousticness',v:40,c:'#b45eff'},{l:'Liveness',v:46,c:'#ff7c3a'}],
    tracks:  [
      {name:'Blinding Lights',artist:'The Weeknd',plays:1820,icon:'🌙',pct:100},
      {name:'As It Was',artist:'Harry Styles',plays:1540,icon:'🌊',pct:85},
      {name:'Levitating',artist:'Dua Lipa',plays:1320,icon:'⚡',pct:73},
      {name:'Stay',artist:'The Kid LAROI',plays:1100,icon:'🔥',pct:60},
      {name:'Peaches',artist:'Justin Bieber',plays:980,icon:'🍑',pct:54},
      {name:'good 4 u',artist:'Olivia Rodrigo',plays:860,icon:'💜',pct:47},
    ],
    albums:  [
      {name:'After Hours',artist:'The Weeknd',plays:3020,emoji:'🌙',bg:'#2d1b33'},
      {name:'Future Nostalgia',artist:'Dua Lipa',plays:2560,emoji:'⚡',bg:'#1a2b3c'},
      {name:'Fine Line',artist:'Harry Styles',plays:2200,emoji:'🌊',bg:'#1a3322'},
      {name:'SOUR',artist:'Olivia Rodrigo',plays:1840,emoji:'💜',bg:'#1f1a33'},
      {name:'Justice',artist:'Justin Bieber',plays:1520,emoji:'✨',bg:'#2b2a1a'},
    ],
  },
  '1Y': {
    monthly: { labels: ['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'], streams: [4800,5200,5600,6000,5800,6200,6800,7100,7200,8500,8681,9200], minutes: [1120,1210,1300,1390,1340,1440,1580,1650,1680,1980,2100,2200] },
    hourly:  [6,3,1,1,1,2,9,32,28,22,20,28,40,35,48,60,68,82,96,88,76,58,34,12],
    genre:   [{l:'Pop',v:27,c:'#ff5fa0'},{l:'R&B',v:26,c:'#b45eff'},{l:'Hip-Hop',v:23,c:'#f7e44b'},{l:'Electronic',v:12,c:'#00e5ff'},{l:'Rock',v:8,c:'#ff7c3a'},{l:'Other',v:4,c:'#3dffb0'}],
    mood:    [{l:'Energy',v:69,c:'#ff5fa0'},{l:'Danceability',v:76,c:'#f7e44b'},{l:'Valence',v:58,c:'#3dffb0'},{l:'Tempo',v:64,c:'#00e5ff'},{l:'Acousticness',v:42,c:'#b45eff'},{l:'Liveness',v:48,c:'#ff7c3a'}],
    tracks:  [
      {name:'Blinding Lights',artist:'The Weeknd',plays:3840,icon:'🌙',pct:100},
      {name:'As It Was',artist:'Harry Styles',plays:3220,icon:'🌊',pct:84},
      {name:'Levitating',artist:'Dua Lipa',plays:2880,icon:'⚡',pct:75},
      {name:'Stay',artist:'The Kid LAROI',plays:2440,icon:'🔥',pct:64},
      {name:'Peaches',artist:'Justin Bieber',plays:2100,icon:'🍑',pct:55},
      {name:'good 4 u',artist:'Olivia Rodrigo',plays:1840,icon:'💜',pct:48},
    ],
    albums:  [
      {name:'After Hours',artist:'The Weeknd',plays:6420,emoji:'🌙',bg:'#2d1b33'},
      {name:'Future Nostalgia',artist:'Dua Lipa',plays:5480,emoji:'⚡',bg:'#1a2b3c'},
      {name:'Fine Line',artist:'Harry Styles',plays:4800,emoji:'🌊',bg:'#1a3322'},
      {name:'SOUR',artist:'Olivia Rodrigo',plays:3980,emoji:'💜',bg:'#1f1a33'},
      {name:'Justice',artist:'Justin Bieber',plays:3220,emoji:'✨',bg:'#2b2a1a'},
    ],
  }
};

let currentPeriod = '3M';
let charts = {};

/* ══════════════════════════════
   CHART.JS DEFAULTS
══════════════════════════════ */
Chart.defaults.color = '#7a6e90';
Chart.defaults.font.family = "'Rajdhani', sans-serif";
Chart.defaults.plugins.legend.display = false;

/* ══════════════════════════════
   MONTHLY TRENDS — Line Chart
══════════════════════════════ */
function buildMonthly(d) {
  const ctx = document.getElementById('monthlyChart').getContext('2d');
  if (charts.monthly) charts.monthly.destroy();

  const grad1 = ctx.createLinearGradient(0,0,0,200);
  grad1.addColorStop(0,'rgba(0,229,255,0.3)');
  grad1.addColorStop(1,'rgba(0,229,255,0)');

  const grad2 = ctx.createLinearGradient(0,0,0,200);
  grad2.addColorStop(0,'rgba(255,95,160,0.2)');
  grad2.addColorStop(1,'rgba(255,95,160,0)');

  charts.monthly = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Streams',
          data: d.streams,
          borderColor: '#00e5ff',
          backgroundColor: grad1,
          borderWidth: 2.5,
          pointBackgroundColor: '#00e5ff',
          pointRadius: 4,
          pointHoverRadius: 7,
          fill: true,
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Minutes',
          data: d.minutes,
          borderColor: '#ff5fa0',
          backgroundColor: grad2,
          borderWidth: 2,
          pointBackgroundColor: '#ff5fa0',
          pointRadius: 4,
          pointHoverRadius: 7,
          fill: true,
          tension: 0.4,
          borderDash: [5,3],
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          display: true,
          labels: { color: '#7a6e90', font: { size: 11 }, boxWidth: 12, padding: 16 }
        },
        tooltip: {
          backgroundColor: '#1c1828',
          borderColor: '#00e5ff',
          borderWidth: 1,
          titleColor: '#f0eaff',
          bodyColor: '#7a6e90',
          padding: 10,
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#7a6e90' } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#00e5ff' }, position: 'left' },
        y1: { grid: { display: false }, ticks: { color: '#ff5fa0' }, position: 'right' }
      }
    }
  });
}

/* ══════════════════════════════
   HOURLY — Bar Chart
══════════════════════════════ */
function buildHourly(d) {
  const ctx = document.getElementById('hourlyChart').getContext('2d');
  if (charts.hourly) charts.hourly.destroy();

  const hours = Array.from({length:24},(_,i)=> i===0?'12a': i<12? i+'a': i===12?'12p':(i-12)+'p');
  const colors = d.map(v => {
    if(v > 90) return '#f7e44b';
    if(v > 60) return '#ff7c3a';
    if(v > 30) return '#ff5fa0';
    return '#b45eff';
  });

  charts.hourly = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: hours,
      datasets: [{
        data: d,
        backgroundColor: colors,
        borderRadius: 3,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        tooltip: {
          backgroundColor: '#1c1828',
          borderColor: '#f7e44b',
          borderWidth: 1,
          titleColor: '#f0eaff',
          bodyColor: '#7a6e90',
          callbacks: { label: ctx => ` ${ctx.raw} streams` }
        }
      },
      scales: {
        x: { grid: { display:false }, ticks: { color:'#7a6e90', font:{size:9}, maxRotation:0 } },
        y: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#7a6e90' } }
      }
    }
  });
}

/* ══════════════════════════════
   GENRE — D3 Donut
══════════════════════════════ */
function buildGenre(d) {
  const el = document.getElementById('genreChart');
  el.innerHTML = '';
  const size = 160;
  el.setAttribute('viewBox',`0 0 ${size} ${size}`);
  el.setAttribute('width','100%');
  el.style.display = 'block';
  el.style.maxHeight = '160px';

  const pie = d3.pie().value(v=>v.v).sort(null);
  const arc = d3.arc().innerRadius(45).outerRadius(72);
  const arcHover = d3.arc().innerRadius(45).outerRadius(78);

  const g = d3.select(el).append('g').attr('transform',`translate(${size/2},${size/2})`);

  const arcs = g.selectAll('path').data(pie(d)).enter().append('path')
    .attr('d', arc)
    .attr('fill', dd => dd.data.c)
    .attr('stroke','#0e0c16')
    .attr('stroke-width', 2)
    .style('cursor','pointer')
    .on('mouseover', function(e, dd) {
      d3.select(this).transition().duration(150).attr('d', arcHover);
      center.text(dd.data.v+'%');
      centerLabel.text(dd.data.l);
    })
    .on('mouseout', function() {
      d3.select(this).transition().duration(150).attr('d', arc);
      center.text('');
      centerLabel.text('Genre');
    });

  const center = g.append('text')
    .attr('text-anchor','middle').attr('dy','-0.1em')
    .attr('fill','#f0eaff').attr('font-size','18px')
    .attr('font-family','Orbitron, sans-serif');

  const centerLabel = g.append('text')
    .attr('text-anchor','middle').attr('dy','1.2em')
    .attr('fill','#7a6e90').attr('font-size','9px')
    .attr('font-family','Rajdhani, sans-serif')
    .text('Genre');

  // Legend
  const leg = document.getElementById('genreLegend');
  leg.innerHTML = '';
  d.forEach(item => {
    leg.innerHTML += `
      <div class="legend-item">
        <div class="legend-dot" style="background:${item.c}"></div>
        <span class="legend-label">${item.l}</span>
        <span class="legend-pct" style="color:${item.c}">${item.v}%</span>
      </div>`;
  });
}

/* ══════════════════════════════
   MOOD — D3 Horizontal Bars
══════════════════════════════ */
function buildMood(d) {
  const el = document.getElementById('mood-chart');
  el.innerHTML = '';

  const W = el.parentElement.clientWidth - 48 || 380;
  const rowH = 38, padTop = 10;
  const H = d.length * rowH + padTop;
  const labelW = 110, barMaxW = W - labelW - 60;

  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el.setAttribute('width', '100%');
  el.setAttribute('height', H);

  const svg = d3.select(el);

  d.forEach((item, i) => {
    const y = padTop + i * rowH;
    const barW = (item.v / 100) * barMaxW;

    // Label
    svg.append('text')
      .attr('x', 0).attr('y', y + 22)
      .attr('fill', '#7a6e90').attr('font-size', '11px')
      .attr('font-family', 'Rajdhani, sans-serif')
      .text(item.l);

    // Background track
    svg.append('rect')
      .attr('x', labelW).attr('y', y + 12)
      .attr('width', barMaxW).attr('height', 10)
      .attr('rx', 5).attr('fill', 'rgba(255,255,255,0.05)');

    // Filled bar (animated)
    svg.append('rect')
      .attr('x', labelW).attr('y', y + 12)
      .attr('width', 0).attr('height', 10)
      .attr('rx', 5).attr('fill', item.c)
      .transition().duration(800).delay(i * 100)
      .attr('width', barW);

    // Value label
    svg.append('text')
      .attr('x', labelW + barMaxW + 8).attr('y', y + 22)
      .attr('fill', item.c)
      .attr('font-size', '12px')
      .attr('font-family', 'Share Tech Mono, monospace')
      .text(item.v + '%');
  });
}

/* ══════════════════════════════
   TOP TRACKS
══════════════════════════════ */
function buildTracks(d) {
  const list = document.getElementById('trackList');
  list.innerHTML = d.map((t,i) => `
    <div class="track-item">
      <span class="track-rank">${String(i+1).padStart(2,'0')}</span>
      <div class="track-thumb">${t.icon}</div>
      <div class="track-info">
        <div class="track-name">${t.name}</div>
        <div class="track-artist">${t.artist}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
        <span class="track-plays">${t.plays.toLocaleString()}</span>
        <div class="track-bar-wrap"><div class="track-bar" style="width:${t.pct}%"></div></div>
      </div>
    </div>`).join('');
}

/* ══════════════════════════════
   TOP ALBUMS
══════════════════════════════ */
function buildAlbums(d) {
  // Album grid
  const grid = document.getElementById('albumsGrid');
  grid.innerHTML = d.map(a => `
    <div class="album-card">
      <div class="album-art" style="background:${a.bg}">${a.emoji}</div>
      <div class="album-name">${a.name}</div>
      <div class="album-plays">${a.plays.toLocaleString()} plays</div>
    </div>`).join('');

  // Bar chart
  const ctx = document.getElementById('albumsChart').getContext('2d');
  if (charts.albums) charts.albums.destroy();
  charts.albums = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.map(a => a.name),
      datasets: [{
        data: d.map(a => a.plays),
        backgroundColor: ['#ff5fa0','#00e5ff','#3dffb0','#b45eff','#f7e44b'],
        borderRadius: 4,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: {
        tooltip: {
          backgroundColor: '#1c1828',
          borderColor: '#3dffb0',
          borderWidth: 1,
          titleColor: '#f0eaff',
          bodyColor: '#7a6e90',
          callbacks: { label: ctx => ` ${ctx.raw.toLocaleString()} plays` }
        }
      },
      scales: {
        x: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#7a6e90' } },
        y: { grid: { display:false }, ticks: { color:'#7a6e90', font:{size:11} } }
      }
    }
  });
}

/* ══════════════════════════════
   RENDER ALL
══════════════════════════════ */
function renderAll(period) {
  const d = data[period];
  buildMonthly(d.monthly);
  buildHourly(d.hourly);
  buildGenre(d.genre);
  buildMood(d.mood);
  buildTracks(d.tracks);
  buildAlbums(d.albums);
}

function setPeriod(p, btn) {
  document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentPeriod = p;
  renderAll(p);
}

// Init
renderAll(currentPeriod);