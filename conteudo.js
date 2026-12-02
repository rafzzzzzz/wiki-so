/* Conteúdo da Wiki de Sistemas Operativos.
   Para acrescentar uma semana: junta os artigos novos a `artigos`, uma entrada a `semanas`,
   os termos novos a `glossario` (ver glossario-por-dar.js), e pendura os artigos numa camada (`camadas`) se fizer sentido.
   Os artigos e o glossário só falam do que já foi dado nas aulas.
   Os artigos aparecem no menu pela ordem das categorias e, dentro de cada uma, pela ordem deste ficheiro.
   Componentes que o HTML dos artigos pode usar: .camadas/.c, .fluxo, .trio, .placa, .tabela, .nota, .aviso, .seg, .passos
   Texto revisto com as regras do unslop (~/.claude/skills/unslop): frases inteiras, palavras simples, sem travessões, poucos negritos e dois pontos. */
window.WIKI = {
  atualizado: '2 de dezembro de 2026',
  lema: 'A matéria das aulas, para estudares em casa. Depois de cada aula acrescento o que demos.',

  categorias: [
    { id: 'so', nome: 'O sistema operativo' },
    { id: 'hw', nome: 'Hardware' },
    { id: 'fw', nome: 'Arranque' },
    { id: 'vm', nome: 'Máquinas virtuais' },
    { id: 'inst', nome: 'Instalar um SO' }
  ],

  /* O desenho da página inicial: o que há entre ti e o hardware. */
  camadas: [
    { k: 'user', nome: 'Tu', papel: 'Usas as aplicações.', artigos: [] },
    { k: 'app', nome: 'Aplicações', papel: 'Chrome, Word, jogos e o VirtualBox.', artigos: [],
      dentro: { nome: 'O VirtualBox cria uma máquina virtual', linhas: [{ k: 'so', t: 'Windows 11 convidado' }, { k: 'hw', t: 'Hardware a fingir' }], artigos: ['maquinas-virtuais', 'vm-windows-11'] } },
    { k: 'so', nome: 'Sistema operativo', papel: 'Windows ou Linux. Gere o hardware e reparte-o pelas aplicações.', artigos: ['o-que-e-um-so'] },
    { k: 'fw', nome: 'Firmware', papel: 'BIOS ou UEFI. Corre primeiro e arranca o SO.', artigos: ['bios-e-uefi'] },
    { k: 'hw', nome: 'Hardware', papel: 'CPU, RAM e disco, todos ligados à motherboard.', artigos: ['cpu-ram-disco', 'motherboard'] }
  ],

  /* A faixa por baixo do desenho: os passos para instalar um SO num PC. */
  percurso: [
    { nome: 'Ficheiro ISO', texto: 'Descarregas o SO do site oficial.', artigo: 'ficheiros-iso' },
    { nome: 'Pen USB', texto: 'Gravas o ISO com o Rufus ou o Ventoy.', artigo: 'pen-usb-arranque' },
    { nome: 'Arranque', texto: 'A BIOS ou UEFI arranca o PC pela pen.', artigo: 'bios-e-uefi' },
    { nome: 'Instalação', texto: 'O instalador copia o SO para o disco.', artigo: 'vm-windows-11' }
  ],

  /* Registo do que se deu em cada semana. A página não o mostra, serve para saber o que já foi dado. */
  semanas: [
    {
      n: 1, data: '',
      titulo: 'O que é um SO e a primeira máquina virtual',
      feito: [
        'O que é um sistema operativo e o que faz',
        'O que é uma máquina virtual e um hipervisor (usamos o VirtualBox)',
        'Criámos uma VM com Windows 11',
        'O que fazem o CPU, a RAM e o disco (HDD ou SSD)'
      ],
      artigos: ['o-que-e-um-so', 'maquinas-virtuais', 'vm-windows-11', 'cpu-ram-disco']
    },
    {
      n: 2, data: '',
      titulo: 'Do ISO à pen USB e à BIOS',
      feito: [
        'Descarregámos os ISO do Windows 11, do Ubuntu e do Linux Mint dos sites oficiais',
        'Gravámos uma pen USB com o Ventoy e depois com o Rufus, para ver a diferença',
        'Experimentámos um simulador de BIOS',
        'A diferença entre a BIOS e a UEFI',
        'O que é a motherboard'
      ],
      artigos: ['ficheiros-iso', 'pen-usb-arranque', 'bios-e-uefi', 'motherboard']
    }
  ],

  artigos: [
    /* ───────────────────────── O sistema operativo ───────────────────────── */
    {
      id: 'o-que-e-um-so', cat: 'so', semana: 1,
      titulo: 'O que é um sistema operativo',
      resumo: 'O sistema operativo (SO) é o programa que controla o computador. Gere o hardware e reparte-o pelas aplicações que usas.',
      html: `
<h2>O SO está entre as aplicações e o hardware</h2>
<p>Tu usas as aplicações. As aplicações pedem coisas ao SO. Só o SO fala diretamente com o hardware.</p>
<div class="camadas">
  <div class="c k-user"><b>Tu</b><span>Carregas em Imprimir.</span></div>
  <div class="c k-app"><b>Aplicação</b><span>O Word pede ao SO para imprimir.</span></div>
  <div class="c k-so"><b>Sistema operativo</b><span>O SO manda a folha para a impressora.</span></div>
  <div class="c k-hw"><b>Hardware</b><span>A impressora imprime.</span></div>
</div>
<p>O Word não sabe falar com a tua impressora, nem com nenhuma outra. Não precisa, porque pede ao SO e o SO trata do resto.</p>

<h2>O que o SO faz</h2>
<ul>
  <li><b>Reparte o processador.</b> Tens o Chrome, o Discord e um jogo abertos. O SO dá um bocadinho de CPU a cada um, tão depressa que parece tudo ao mesmo tempo.</li>
  <li><b>Gere a memória.</b> Decide que parte da RAM fica para cada programa e não deixa um mexer na RAM do outro.</li>
  <li><b>Guarda os ficheiros.</b> Organiza o disco em pastas e ficheiros, para não teres de saber em que sítio do disco está cada coisa.</li>
  <li><b>Controla os dispositivos.</b> O teclado, o rato, o ecrã, a pen USB e a impressora passam todos pelo SO.</li>
  <li><b>Protege o sistema.</b> Usa contas de utilizador, palavras-passe e permissões para decidir quem pode ver e mexer em quê.</li>
  <li><b>Dá-te uma interface.</b> Pode ser o ambiente de trabalho com janelas ou a linha de comandos, onde escreves ordens.</li>
</ul>

<h2>Exemplos de SO</h2>
<div class="tabela"><table>
  <thead><tr><th>SO</th><th>Onde se usa</th><th>Quem faz</th></tr></thead>
  <tbody>
    <tr><td>Windows 11</td><td>PCs e portáteis</td><td>Microsoft</td></tr>
    <tr><td>macOS</td><td>Computadores da Apple</td><td>Apple</td></tr>
    <tr><td>Linux (Ubuntu, Linux Mint…)</td><td>PCs e a maior parte dos servidores da Internet</td><td>Comunidade e empresas</td></tr>
    <tr><td>Android</td><td>Telemóveis e tablets</td><td>Google, a partir do Linux</td></tr>
    <tr><td>iOS</td><td>iPhone</td><td>Apple</td></tr>
  </tbody>
</table></div>
<p>O Ubuntu e o Linux Mint são duas versões de Linux, feitas por equipas diferentes. O Linux Mint é feito a partir do Ubuntu.</p>

<h2>Sem SO, um PC não faz nada</h2>
<p>Liga um PC sem SO e só vês uma mensagem do firmware a dizer que não encontrou nada para arrancar. As peças estão lá todas, mas falta o programa que as gere. Vê <a href="#bios-e-uefi">BIOS e UEFI</a>.</p>`
    },

    /* ───────────────────────── Hardware ───────────────────────── */
    {
      id: 'cpu-ram-disco', cat: 'hw', semana: 1,
      titulo: 'CPU, RAM e disco',
      resumo: 'São as três peças principais de um computador. O CPU (processador) faz o trabalho, a RAM (memória) guarda o que está a ser usado agora e o disco guarda tudo, mesmo com o PC desligado.',
      html: `
<h2>Uma comparação com uma cozinha</h2>
<div class="trio">
  <div class="k-hw"><p class="grande">CPU</p><h3>O cozinheiro</h3><p>Faz o trabalho todo. Mede-se em <b>núcleos</b> (em inglês, cores), que são quantos cozinheiros há, e em <b>GHz</b>, que é a rapidez de cada um.</p></div>
  <div class="k-hw"><p class="grande">RAM</p><h3>A bancada</h3><p>Só lá está o que estás a usar agora. É rápida mas pequena, e fica vazia quando desligas o PC. Mede-se em <b>GB</b>.</p></div>
  <div class="k-hw"><p class="grande">Disco</p><h3>A despensa</h3><p>Guarda tudo, mesmo com o PC desligado. É grande mas mais lento. Mede-se em <b>GB</b> ou <b>TB</b>.</p></div>
</div>

<h2>O que acontece quando abres um jogo</h2>
<ol class="fluxo">
  <li><b>Disco</b><span>O jogo está guardado no disco.</span></li>
  <li><b>RAM</b><span>O SO copia para a RAM a parte do jogo que é necessária agora.</span></li>
  <li><b>CPU</b><span>O CPU executa o jogo a partir da RAM.</span></li>
</ol>
<p>Um jogo demora a abrir porque está a passar do disco para a RAM. Depois corre depressa. Se a RAM enche, o SO passa parte dela para o disco e tem de a ir lá buscar a toda a hora. O disco é muito mais lento do que a RAM, por isso o PC fica muito lento.</p>

<h2>HDD ou SSD</h2>
<figure class="desenho dois">
<svg class="dg" viewBox="0 0 340 276" role="img" aria-label="Um HDD aberto, com um prato que gira e um braço que se move até aos dados para os ler">
  <defs><marker id="hdd-seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#9A4A0C"/></marker></defs>
  <text class="tt" x="104" y="22" text-anchor="middle">HDD</text>
  <rect x="24" y="36" width="160" height="230" rx="8" fill="#A7AEB5" stroke="#7D858C" stroke-width="1.5"/>
  <g fill="#7D858C"><circle cx="34" cy="46" r="3"/><circle cx="174" cy="46" r="3"/><circle cx="34" cy="256" r="3"/><circle cx="174" cy="256" r="3"/></g>
  <circle cx="104" cy="122" r="72" fill="#DCE0E4" stroke="#9AA1A8"/>
  <circle cx="104" cy="122" r="58" fill="none" stroke="#C4CAD0"/>
  <circle cx="104" cy="122" r="44" fill="none" stroke="#C4CAD0"/>
  <circle cx="104" cy="122" r="17" fill="#B5BCC2" stroke="#8E979F"/>
  <circle cx="104" cy="122" r="5" fill="#7D858C"/>
  <path d="M43.9 100.1A64 64 0 0 1 125.9 61.9" fill="none" stroke="#9A4A0C" stroke-width="3" marker-end="url(#hdd-seta)"/>
  <path d="M151.6 224.7L123.2 147.2L128.8 144.8L164.4 219.3Z" fill="#CDD2D7" stroke="#8E979F"/>
  <circle cx="126" cy="146" r="4" fill="#4A5157"/>
  <circle cx="158" cy="222" r="13" fill="#6B747C" stroke="#4A5157"/>
  <circle cx="158" cy="222" r="4" fill="#A7AEB5"/>
  <path d="M101.6 144.3A96 96 0 0 1 141.3 127.5" fill="none" stroke="#9A4A0C" stroke-width="2.5" marker-start="url(#hdd-seta)" marker-end="url(#hdd-seta)"/>
  <path class="ln" d="M168 98L194 78"/>
  <text class="tb" x="200" y="74">Prato</text>
  <text class="tm" x="200" y="90">gira sem parar</text>
  <path class="ln" d="M147 186L194 172"/>
  <text class="tb" x="200" y="170">Braço que lê</text>
  <text class="tm" x="200" y="186">vai até aos dados</text>
</svg>
<svg class="dg" viewBox="0 0 340 276" role="img" aria-label="Um SSD aberto, só com chips de memória e sem peças a mexer">
  <text class="tt" x="104" y="22" text-anchor="middle">SSD</text>
  <rect x="24" y="36" width="160" height="230" rx="8" fill="#4A5157" stroke="#363C42" stroke-width="1.5"/>
  <rect x="36" y="48" width="136" height="196" rx="4" fill="#2D5B4C"/>
  <g stroke="#3B7262" stroke-width="2" fill="none"><path d="M73 104V116M135 104V116M73 158V170M135 158V170M104 212V244"/></g>
  <g fill="#1F2328"><rect x="50" y="62" width="46" height="42" rx="2"/><rect x="112" y="62" width="46" height="42" rx="2"/><rect x="50" y="116" width="46" height="42" rx="2"/><rect x="112" y="116" width="46" height="42" rx="2"/><rect x="50" y="170" width="46" height="42" rx="2"/><rect x="112" y="170" width="46" height="42" rx="2"/></g>
  <g fill="#5A636B"><circle cx="56" cy="68" r="1.6"/><circle cx="118" cy="68" r="1.6"/><circle cx="56" cy="122" r="1.6"/><circle cx="118" cy="122" r="1.6"/><circle cx="56" cy="176" r="1.6"/><circle cx="118" cy="176" r="1.6"/></g>
  <rect x="64" y="250" width="80" height="10" rx="2" fill="#C9B26B"/>
  <path class="ln" d="M160 83L194 80"/>
  <text class="tb" x="200" y="78">Chips de memória</text>
  <text class="tm" x="200" y="94">guardam os dados</text>
  <path class="ln" d="M174 176L194 172"/>
  <text class="tb" x="200" y="170">Sem peças a mexer</text>
  <text class="tm" x="200" y="186">lê logo o que precisa</text>
</svg>
<figcaption>No HDD, o prato gira e o braço tem de ir até ao sítio dos dados antes de os ler. Por isso é mais lento, e uma pancada com o disco a trabalhar pode estragá-lo. O SSD só tem chips e nada se mexe.</figcaption>
</figure>
<div class="tabela"><table>
  <thead><tr><th></th><th>HDD (disco rígido)</th><th>SSD</th></tr></thead>
  <tbody>
    <tr><td>Como funciona</td><td>Pratos magnéticos a girar e um braço que lê</td><td>Chips de memória, sem peças a mexer</td></tr>
    <tr><td>Velocidade</td><td>Lento</td><td>Muito mais rápido, o PC arranca em segundos</td></tr>
    <tr><td>Pancadas</td><td>Pode estragar-se, sobretudo a trabalhar</td><td>Aguenta muito melhor</td></tr>
    <tr><td>Preço por GB</td><td>Mais barato</td><td>Mais caro</td></tr>
    <tr><td>Usa-se para</td><td>Guardar muita coisa, como cópias de segurança</td><td>O disco do SO e dos programas</td></tr>
  </tbody>
</table></div>

<h2>As medidas de um PC normal</h2>
<div class="tabela"><table>
  <thead><tr><th>Peça</th><th>Mede-se em</th><th>Num PC de gama média</th></tr></thead>
  <tbody>
    <tr><td>CPU</td><td>Núcleos e GHz</td><td>6 a 8 núcleos, 3 a 5 GHz</td></tr>
    <tr><td>RAM</td><td>GB</td><td>16 GB</td></tr>
    <tr><td>Disco</td><td>GB e TB (1 TB = 1000 GB)</td><td>SSD de 512 GB a 1 TB</td></tr>
  </tbody>
</table></div>
<p>Os valores da última coluna são aproximados e mudam de ano para ano.</p>

<h2>A máquina virtual usa parte destas peças</h2>
<p>A VM não tem peças suas. O VirtualBox dá-lhe uma parte dos núcleos do CPU, da RAM e do disco do PC. Quanto lhe dás depende do PC. Num PC com mais núcleos e mais RAM podes dar mais. O disco da VM é só um ficheiro grande no disco do PC, com a extensão <code>.vdi</code>. Vê <a href="#vm-windows-11">Criar a VM do Windows 11</a>.</p>
<figure class="desenho partes">
  <div class="parte">
    <p><b>CPU</b></p>
    <div class="barra" style="--n:8"><i class="p-vm"></i><i class="p-vm"></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="quem"><span class="vm-t">Núcleos para a VM</span><span>Ficam para o PC</span></p>
  </div>
  <div class="parte">
    <p><b>RAM</b></p>
    <div class="barra" style="--n:16"><i class="p-vm"></i><i class="p-vm"></i><i class="p-vm"></i><i class="p-vm"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="quem"><span class="vm-t">RAM para a VM</span><span>Fica para o PC</span></p>
  </div>
  <div class="parte">
    <p><b>Disco</b></p>
    <div class="barra" style="--n:8"><i class="p-vm"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="quem"><span class="vm-t">O ficheiro .vdi da VM</span><span>Fica para o PC</span></p>
  </div>
  <figcaption>A VM fica com uma parte de cada peça e o Windows do PC fica com o resto. O tamanho de cada parte escolhes tu, conforme o PC. Nunca dês à VM mais de metade da RAM, porque o Windows do PC também precisa dela.</figcaption>
</figure>`
    },
    {
      id: 'motherboard', cat: 'hw', semana: 2,
      titulo: 'A motherboard',
      resumo: 'A motherboard (placa-mãe) é a placa grande onde tudo se liga: o CPU, a RAM, os discos, a placa gráfica e as portas. As peças comunicam umas com as outras através dela.',
      html: `
<h2>As partes que tens de saber reconhecer</h2>
<div class="placa">
<figure class="desenho">
<svg viewBox="0 0 420 440" role="img" aria-label="Desenho de uma motherboard com sete partes numeradas">
  <defs>
    <pattern id="pinos" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="#7D858C"/></pattern>
    <pattern id="furos" width="9" height="8" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="5" height="4" rx="1" fill="#4A5157"/></pattern>
  </defs>
  <rect x="6" y="6" width="408" height="428" rx="10" fill="#2D5B4C"/>
  <g stroke="#3B7262" stroke-width="2" fill="none"><path d="M60 214H110M240 107H262M246 213H330V300M300 269H352M140 318V356"/></g>
  <g fill="#C9B26B"><circle cx="24" cy="418" r="5"/><circle cx="396" cy="24" r="5"/><circle cx="396" cy="418" r="5"/><circle cx="250" cy="290" r="5"/></g>
  <rect x="14" y="24" width="42" height="172" rx="3" fill="#8E979F"/>
  <g fill="#262C32"><rect x="22" y="36" width="26" height="22" rx="2"/><rect x="22" y="66" width="26" height="22" rx="2"/><rect x="22" y="126" width="26" height="22" rx="2"/><rect x="22" y="156" width="26" height="28" rx="2"/></g>
  <rect x="22" y="96" width="26" height="22" rx="2" fill="#2F64D6"/>
  <rect x="120" y="48" width="120" height="120" rx="5" fill="#C9CED3" stroke="#8E979F" stroke-width="2"/>
  <rect x="134" y="62" width="92" height="92" fill="#AEB5BB"/><rect x="134" y="62" width="92" height="92" fill="url(#pinos)"/>
  <g fill="#1F2328"><rect x="268" y="36" width="10" height="200" rx="2"/><rect x="286" y="36" width="10" height="200" rx="2"/><rect x="304" y="36" width="10" height="200" rx="2"/><rect x="322" y="36" width="10" height="200" rx="2"/></g>
  <g fill="#D6DADE"><rect x="267" y="30" width="12" height="8" rx="2"/><rect x="285" y="30" width="12" height="8" rx="2"/><rect x="303" y="30" width="12" height="8" rx="2"/><rect x="321" y="30" width="12" height="8" rx="2"/></g>
  <rect x="356" y="110" width="30" height="100" rx="3" fill="#E9ECEE" stroke="#9AA3AB"/><rect x="359" y="113" width="24" height="94" fill="url(#furos)"/>
  <rect x="96" y="200" width="16" height="28" rx="2" fill="#1F2328"/>
  <rect x="112" y="203" width="128" height="22" rx="2" fill="#20262C"/><rect x="132" y="207" width="30" height="14" rx="1" fill="#3A424A"/><rect x="172" y="207" width="30" height="14" rx="1" fill="#3A424A"/>
  <circle cx="246" cy="214" r="5" fill="#C9CED3"/>
  <rect x="64" y="262" width="236" height="14" rx="2" fill="#1F2328"/><rect x="292" y="258" width="10" height="22" rx="2" fill="#D6DADE"/>
  <rect x="64" y="316" width="70" height="12" rx="2" fill="#1F2328"/>
  <g fill="#1F2328"><rect x="330" y="300" width="30" height="18" rx="2"/><rect x="366" y="300" width="30" height="18" rx="2"/><rect x="330" y="328" width="30" height="18" rx="2"/><rect x="366" y="328" width="30" height="18" rx="2"/></g>
  <rect x="250" y="338" width="28" height="28" rx="2" fill="#111417"/><circle cx="256" cy="344" r="2" fill="#5A636B"/>
  <circle cx="180" cy="384" r="26" fill="#9AA1A8"/><circle cx="180" cy="384" r="22" fill="#D3D7DB"/><circle cx="180" cy="384" r="15" fill="#C2C7CC"/>
  <g class="marcas">
    <g transform="translate(124 52)"><circle r="14"/><text y="5">1</text></g>
    <g transform="translate(300 24)"><circle r="14"/><text y="5">2</text></g>
    <g transform="translate(332 292)"><circle r="14"/><text y="5">3</text></g>
    <g transform="translate(64 258)"><circle r="14"/><text y="5">4</text></g>
    <g transform="translate(264 322)"><circle r="14"/><text y="5">5</text></g>
    <g transform="translate(371 102)"><circle r="14"/><text y="5">6</text></g>
    <g transform="translate(35 20)"><circle r="14"/><text y="5">7</text></g>
  </g>
</svg>
<figcaption>Desenho simplificado de uma motherboard de PC de secretária.</figcaption>
</figure>
<ol class="legenda">
  <li><b>Processador (CPU).</b> Encaixa aqui, por baixo do dissipador e da ventoinha.</li>
  <li><b>Ranhuras da RAM.</b> Os pentes de memória encaixam aqui. Normalmente há 2 ou 4.</li>
  <li><b>Portas SATA.</b> Aqui ligam-se os cabos dos discos e dos leitores de DVD.</li>
  <li><b>Ranhura PCIe.</b> Aqui encaixa a placa gráfica.</li>
  <li><b>Chip da BIOS/UEFI.</b> Guarda o firmware, o primeiro programa a correr.</li>
  <li><b>Ficha de alimentação.</b> Aqui liga o cabo grande de 24 pinos que vem da fonte de alimentação.</li>
  <li><b>Painel traseiro.</b> São as portas que vês atrás do PC, para USB, rede, som e vídeo.</li>
</ol>
</div>

<h2>Nem todas as peças servem em todas as motherboards</h2>
<ul>
  <li><b>O processador.</b> Tem de encaixar na motherboard. Um CPU da Intel não encaixa numa motherboard feita para a AMD, nem o contrário.</li>
  <li><b>A RAM.</b> Há dois tipos atuais, DDR4 e DDR5, e não encaixam na mesma ranhura.</li>
  <li><b>Os discos.</b> Só podes ligar tantos discos quantas as ligações que a motherboard tem.</li>
</ul>
<p>A motherboard traz também a <a href="#bios-e-uefi">BIOS ou UEFI</a>, que funciona como o menu de definições da placa.</p>
<div class="nota">Nos portáteis é igual, mas tudo está mais apertado. Em muitos modelos a RAM vem soldada à placa e não se pode trocar nem aumentar.</div>`
    },

    /* ───────────────────────── Arranque ───────────────────────── */
    {
      id: 'bios-e-uefi', cat: 'fw', semana: 2,
      titulo: 'BIOS e UEFI',
      resumo: 'A BIOS e a UEFI funcionam como o menu de definições da motherboard. São o primeiro programa a correr quando ligas o PC. Verificam as peças e escolhem de onde arrancar o SO. A UEFI é a versão moderna da BIOS.',
      html: `
<h2>O que acontece quando carregas no botão</h2>
<ol class="fluxo">
  <li><b>Ligar</b><span>A fonte dá corrente à motherboard.</span></li>
  <li><b>Firmware</b><span>A BIOS ou UEFI, gravada num chip da motherboard, acorda e verifica as peças.</span></li>
  <li><b>Ordem de arranque</b><span>Procura um SO no disco, na pen USB ou na rede, pela ordem definida.</span></li>
  <li><b>SO</b><span>Entrega o PC ao carregador de arranque (bootloader), que arranca o Windows ou o Linux.</span></li>
</ol>
<p>Firmware é um programa gravado num chip de uma peça. Fica entre o hardware e o SO.</p>

<h2>O que se muda na BIOS/UEFI</h2>
<ul>
  <li><b>A ordem de arranque</b> (boot order). Pões a pen USB antes do disco para instalar um SO.</li>
  <li><b>A data e a hora.</b></li>
  <li><b>As peças ligadas.</b> Podes desligar as portas USB, o som ou a rede.</li>
  <li><b>A virtualização</b> (Intel VT-x ou AMD-V, que em muitas placas AMD aparece como SVM). Tem de estar ligada para o VirtualBox conseguir correr VM.</li>
  <li><b>As palavras-passe.</b> Servem para ninguém mexer nas definições nem arrancar o PC sem autorização.</li>
  <li><b>O Arranque Seguro (Secure Boot) e o TPM.</b></li>
</ul>
<div class="nota">Para entrar, carrega em <kbd>Del</kbd> ou <kbd>F2</kbd> logo que o PC liga. São as teclas mais comuns. No Windows 11 também dá. Vai a Definições › Sistema › Recuperação › Arranque avançado › Reiniciar agora, e depois a Resolução de problemas › Opções avançadas › Definições de Firmware UEFI › Reiniciar.</div>

<h2>O PC arranca pelo primeiro dispositivo que tem um SO</h2>
<figure class="desenho">
<svg class="dg" viewBox="0 0 360 358" role="img" aria-label="O PC experimenta a pen USB, depois o disco e depois a rede, e arranca o primeiro onde encontra um SO">
  <defs><marker id="ordem-seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="ponta" d="M0 0L10 5L0 10z"/></marker></defs>
  <g class="k-fw"><rect class="suave" x="20" y="4" width="112" height="32" rx="16"/></g>
  <text class="tb" x="76" y="25" text-anchor="middle">Ligas o PC</text>
  <line class="seta" x1="76" y1="36" x2="76" y2="55" marker-end="url(#ordem-seta)"/>
  <rect class="cx" x="20" y="58" width="112" height="40" rx="8"/>
  <g class="k-fw"><circle class="cor" cx="42" cy="78" r="12"/><text class="on" x="42" y="82.5" text-anchor="middle" font-size="12">1</text></g>
  <text class="tb" x="62" y="83">Pen USB</text>
  <line class="seta" x1="132" y1="78" x2="219" y2="78" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="176" y="70" text-anchor="middle">tem SO? sim</text>
  <g class="k-so"><rect class="suave" x="222" y="58" width="134" height="40" rx="8"/></g>
  <text class="tb" x="289" y="83" text-anchor="middle">Arranca a pen</text>
  <line class="seta" x1="76" y1="98" x2="76" y2="141" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="86" y="124">não</text>
  <rect class="cx" x="20" y="144" width="112" height="40" rx="8"/>
  <g class="k-fw"><circle class="cor" cx="42" cy="164" r="12"/><text class="on" x="42" y="168.5" text-anchor="middle" font-size="12">2</text></g>
  <text class="tb" x="62" y="169">Disco</text>
  <line class="seta" x1="132" y1="164" x2="219" y2="164" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="176" y="156" text-anchor="middle">tem SO? sim</text>
  <g class="k-so"><rect class="suave" x="222" y="144" width="134" height="40" rx="8"/></g>
  <text class="tb" x="289" y="169" text-anchor="middle">Arranca o disco</text>
  <line class="seta" x1="76" y1="184" x2="76" y2="227" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="86" y="210">não</text>
  <rect class="cx" x="20" y="230" width="112" height="40" rx="8"/>
  <g class="k-fw"><circle class="cor" cx="42" cy="250" r="12"/><text class="on" x="42" y="254.5" text-anchor="middle" font-size="12">3</text></g>
  <text class="tb" x="62" y="255">Rede</text>
  <line class="seta" x1="132" y1="250" x2="219" y2="250" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="176" y="242" text-anchor="middle">tem SO? sim</text>
  <g class="k-so"><rect class="suave" x="222" y="230" width="134" height="40" rx="8"/></g>
  <text class="tb" x="289" y="255" text-anchor="middle">Arranca pela rede</text>
  <line class="seta" x1="76" y1="270" x2="76" y2="313" marker-end="url(#ordem-seta)"/>
  <text class="tm" x="86" y="296">não</text>
  <rect class="fim" x="20" y="316" width="262" height="36" rx="8"/>
  <text class="tb" x="151" y="339" text-anchor="middle">Nenhum tem SO e aparece um erro</text>
</svg>
<figcaption>O PC experimenta os dispositivos pela ordem da lista e arranca o primeiro que tem um SO. Para instalar um SO pela pen, põe a pen antes do disco. Se o disco vier primeiro, o PC arranca o Windows que lá está e nem chega a ver a pen.</figcaption>
</figure>

<h2>A UEFI é a BIOS moderna</h2>
<figure class="desenho dois">
<svg class="dg" viewBox="0 0 340 262" role="img" aria-label="Ecrã de uma BIOS antiga, azul e só com texto, com a ordem de arranque">
  <text class="tt" x="170" y="22" text-anchor="middle">BIOS</text>
  <rect x="4" y="32" width="332" height="226" rx="10" fill="#2A3138"/>
  <rect x="14" y="42" width="312" height="206" fill="#0000AA"/>
  <g class="mono" font-size="11">
    <text x="170" y="62" text-anchor="middle" fill="#FFFFFF">Advanced BIOS Features</text>
    <line x1="14" y1="72" x2="326" y2="72" stroke="#AAAAAA"/>
    <rect x="20" y="82" width="300" height="18" fill="#AAAAAA"/>
    <text x="26" y="95" fill="#0000AA">First Boot Device</text><text x="200" y="95" fill="#0000AA">[USB-HDD]</text>
    <text x="26" y="117" fill="#FFFFFF">Second Boot Device</text><text x="200" y="117" fill="#FFFF55">[Hard Disk]</text>
    <text x="26" y="139" fill="#FFFFFF">Third Boot Device</text><text x="200" y="139" fill="#FFFF55">[LAN]</text>
    <text x="26" y="161" fill="#FFFFFF">Boot Other Device</text><text x="200" y="161" fill="#FFFF55">[Enabled]</text>
    <text x="26" y="183" fill="#FFFFFF">Boot Up NumLock Status</text><text x="200" y="183" fill="#FFFF55">[On]</text>
    <line x1="14" y1="208" x2="326" y2="208" stroke="#AAAAAA"/>
    <g fill="#FFFFFF" font-size="10.5"><text x="24" y="232">↑↓:Move</text><text x="100" y="232">Enter:Select</text><text x="194" y="232">F10:Save</text><text x="264" y="232">Esc:Exit</text></g>
  </g>
</svg>
<svg class="dg" viewBox="0 0 340 262" role="img" aria-label="Ecrã de uma UEFI, gráfico e com rato, onde se arrasta a pen USB para o primeiro lugar da ordem de arranque">
  <text class="tt" x="170" y="22" text-anchor="middle">UEFI</text>
  <rect x="4" y="32" width="332" height="226" rx="10" fill="#2A3138"/>
  <rect x="14" y="42" width="312" height="206" fill="#161B21"/>
  <rect x="14" y="42" width="312" height="24" fill="#232B34"/>
  <text x="24" y="58" fill="#FFFFFF" font-size="11" font-weight="700">UEFI Setup</text>
  <text x="316" y="58" text-anchor="end" fill="#9AA5B1" font-size="11">10:42</text>
  <rect x="24" y="76" width="120" height="162" rx="6" fill="#232B34"/>
  <text x="34" y="94" fill="#9AA5B1" font-size="10">CPU</text>
  <text x="34" y="112" fill="#FFFFFF" font-size="13" font-weight="700">3.6 GHz</text>
  <path d="M58 166A26 26 0 0 1 110 166" fill="none" stroke="#3A4652" stroke-width="6" stroke-linecap="round"/>
  <path d="M58 166A26 26 0 0 1 79.9 140.3" fill="none" stroke="#3FD3C1" stroke-width="6" stroke-linecap="round"/>
  <text x="84" y="164" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">45 °C</text>
  <text x="34" y="200" fill="#9AA5B1" font-size="10">Memory</text>
  <text x="34" y="218" fill="#FFFFFF" font-size="13" font-weight="700">16 GB</text>
  <rect x="154" y="76" width="162" height="162" rx="6" fill="#232B34"/>
  <text x="164" y="94" fill="#FFFFFF" font-size="11" font-weight="700">Boot Priority</text>
  <rect x="164" y="106" width="142" height="34" rx="5" fill="#1E5CD0"/>
  <rect x="174" y="117" width="9" height="15" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><rect x="176" y="113" width="5" height="4" fill="#FFFFFF"/>
  <text x="192" y="128" fill="#FFFFFF" font-size="12" font-weight="700">Pen USB</text>
  <g stroke="#FFFFFF" stroke-width="1.5"><path d="M288 118H298M288 123H298M288 128H298"/></g>
  <rect x="164" y="148" width="142" height="34" rx="5" fill="#2E3843"/>
  <rect x="172" y="159" width="14" height="12" rx="2" fill="none" stroke="#C9D1D9" stroke-width="1.5"/><circle cx="179" cy="165" r="2.5" fill="#C9D1D9"/>
  <text x="192" y="170" fill="#E3E9EE" font-size="12">Windows (SSD)</text>
  <g stroke="#9AA5B1" stroke-width="1.5"><path d="M288 160H298M288 165H298M288 170H298"/></g>
  <path d="M262 124V141L266.5 137L269.5 144L272.5 143L269.5 136H275Z" fill="#FFFFFF" stroke="#111111"/>
</svg>
<figcaption>Os dois ecrãs mostram a mesma definição, a ordem de arranque, com a pen USB em primeiro lugar. Na BIOS só usas o teclado, com as setas e o Enter. Na UEFI também podes usar o rato e arrastar os discos para mudar a ordem.</figcaption>
</figure>
<div class="tabela"><table>
  <thead><tr><th></th><th>BIOS</th><th>UEFI</th></tr></thead>
  <tbody>
    <tr><td>Desde</td><td>O primeiro PC da IBM, em 1981</td><td>Comum nos PCs desde cerca de 2012</td></tr>
    <tr><td>Aspeto</td><td>Texto azul e cinzento, só teclado</td><td>Gráfico, com rato</td></tr>
    <tr><td>Arranque Seguro</td><td>Não tem</td><td>Tem</td></tr>
    <tr><td>Windows 11</td><td>Não instala, a não ser com truques como os do Rufus</td><td>É obrigatória</td></tr>
  </tbody>
</table></div>
<div class="nota">Muita gente continua a chamar «BIOS» à UEFI. Muitas UEFI também têm um modo de compatibilidade, chamado CSM ou Legacy, que imita a BIOS antiga para arrancar sistemas antigos.</div>

<h2>O Arranque Seguro só deixa arrancar o que está assinado</h2>
<p>Com o Arranque Seguro (Secure Boot) ligado, a UEFI só arranca carregadores de arranque com uma assinatura digital de confiança. Assim, um vírus escondido no arranque não consegue correr antes do Windows. O Windows 11 exige um PC que tenha Arranque Seguro, por isso a <a href="#vm-windows-11">VM</a> também o tem ligado.</p>
<div class="seg"><b>Segurança.</b> Quem tem o PC à frente pode mudar a ordem de arranque e arrancar outro SO a partir de uma pen. Por isso, nas empresas e na escola, a BIOS/UEFI tem palavra-passe e o arranque por USB está bloqueado.</div>`
    },

    /* ───────────────────────── Máquinas virtuais ───────────────────────── */
    {
      id: 'maquinas-virtuais', cat: 'vm', semana: 1,
      titulo: 'Máquinas virtuais e hipervisor',
      resumo: 'Uma máquina virtual (VM) é um computador feito por um programa. As peças são a fingir, mas o SO que instalas nela é a sério. O programa que cria as VM chama-se hipervisor. Nas aulas usamos o VirtualBox.',
      html: `
<h2>Um PC dentro do PC</h2>
<div class="camadas">
  <div class="c k-vm caixa"><b>Máquina virtual</b>
    <div class="camadas">
      <div class="c k-app"><b>Aplicações</b><span>O que instalares dentro da VM.</span></div>
      <div class="c k-so"><b>Windows 11</b><span>O convidado, um SO a sério.</span></div>
      <div class="c k-hw"><b>Hardware a fingir</b><span>Os processadores, a RAM e o disco que o VirtualBox lhe dá.</span></div>
    </div>
  </div>
  <div class="c k-app"><b>VirtualBox</b><span>O hipervisor. Cria o hardware a fingir.</span></div>
  <div class="c k-so"><b>Windows do PC</b><span>O anfitrião.</span></div>
  <div class="c k-hw"><b>Hardware verdadeiro</b><span>O CPU, a RAM e o disco do PC da escola.</span></div>
</div>
<div class="tabela"><table>
  <thead><tr><th>Palavra</th><th>Quer dizer</th><th>Na sala</th></tr></thead>
  <tbody>
    <tr><td>Anfitrião (host)</td><td>O SO do computador verdadeiro</td><td>O Windows do PC</td></tr>
    <tr><td>Convidado (guest)</td><td>O SO que corre dentro da VM</td><td>O Windows 11 da VM</td></tr>
    <tr><td>Hipervisor</td><td>O programa que cria o hardware a fingir e gere as VM</td><td>O VirtualBox</td></tr>
  </tbody>
</table></div>

<h2>Para que serve uma VM</h2>
<ul>
  <li>Experimentar outro SO sem apagar o teu, por exemplo um Linux dentro do Windows.</li>
  <li>Fazer testes arriscados. Se correr mal, apagas a VM e crias outra.</li>
  <li>Ter vários PCs num só, por exemplo um servidor e dois clientes no mesmo portátil.</li>
  <li>Abrir ficheiros suspeitos longe do teu PC verdadeiro. Em cibersegurança faz-se muito.</li>
  <li>Correr programas antigos que já não funcionam no SO novo.</li>
</ul>

<h2>Há dois tipos de hipervisor</h2>
<div class="tabela"><table>
  <thead><tr><th>Tipo</th><th>Onde corre</th><th>Exemplos</th></tr></thead>
  <tbody>
    <tr><td>Tipo 2</td><td>É um programa instalado num SO normal</td><td>VirtualBox, VMware Workstation</td></tr>
    <tr><td>Tipo 1</td><td>Instala-se diretamente no hardware, sem SO por baixo</td><td>Proxmox VE, VMware ESXi, Hyper-V</td></tr>
  </tbody>
</table></div>
<p>O tipo 2 é o mais fácil para aprender. O tipo 1 usa-se em servidores, onde uma só máquina corre dezenas de VM.</p>
<div class="seg"><b>Segurança.</b> Uma VM separa bem o que corre lá dentro do teu PC, mas não totalmente. As pastas partilhadas, o copiar e colar e o arrastar e largar deixam passar ficheiros entre a VM e o PC. Desliga-os quando testares coisas suspeitas.</div>`
    },
    {
      id: 'vm-windows-11', cat: 'vm', semana: 1,
      titulo: 'Criar a VM do Windows 11',
      resumo: 'Criar uma VM é parecido com montar um PC. Escolhes quantos processadores, quanta RAM e quanto disco lhe dás, e pões lá o ISO do SO. Os valores dependem do PC e do SO que vais instalar.',
      html: `
<h2>Quanto CPU, RAM e disco dar à VM</h2>
<p>Não há um valor certo para todas as VM. Depende de duas coisas.</p>
<ul>
  <li>Do SO que vais instalar. Cada SO tem um mínimo, e abaixo dele o instalador não continua ou o SO fica muito lento.</li>
  <li>Do PC onde a VM corre. O Windows do PC continua a trabalhar enquanto a VM está ligada, e também precisa de CPU e de RAM.</li>
</ul>
<div class="tabela"><table>
  <thead><tr><th>Peça</th><th>Quanto dar</th><th>Porquê</th></tr></thead>
  <tbody>
    <tr><td>Processadores</td><td>Entre o mínimo do SO e metade dos núcleos do PC</td><td>Com mais processadores a VM fica mais rápida, mas sobra menos CPU para o PC.</td></tr>
    <tr><td>Memória (RAM)</td><td>Entre o mínimo do SO e metade da RAM do PC</td><td>Enquanto a VM está ligada, a RAM que lhe deste fica só para ela. O PC precisa do resto para o Windows dele e para o VirtualBox.</td></tr>
    <tr><td>Disco</td><td>Pelo menos o mínimo do SO, num disco dinâmico</td><td>Num disco dinâmico, o ficheiro <code>.vdi</code> começa pequeno e cresce à medida que a VM o enche.</td></tr>
  </tbody>
</table></div>
<p>Se deres demasiado à VM, ficam lentos os dois, a VM e o PC. No VirtualBox, as barras da memória e dos processadores têm uma parte verde, que é segura para esse PC. Fica dentro dela.</p>

<h2>O que o Windows 11 exige</h2>
<div class="tabela"><table>
  <thead><tr><th>Definição</th><th>Valor</th><th>Porquê</th></tr></thead>
  <tbody>
    <tr><td>Tipo</td><td>Windows 11 (64-bit)</td><td>O VirtualBox propõe logo valores que chegam para o Windows 11.</td></tr>
    <tr><td>Memória</td><td>Pelo menos 4 GB (4096 MB)</td><td>É o mínimo. Com menos, o instalador não continua.</td></tr>
    <tr><td>Processadores</td><td>Pelo menos 2</td><td>É o mínimo. Com menos, o instalador não continua.</td></tr>
    <tr><td>Disco</td><td>Pelo menos 64 GB</td><td>É o mínimo. Com menos, o instalador não continua.</td></tr>
    <tr><td>EFI</td><td>Ligado, com Arranque Seguro</td><td>O Windows 11 exige <a href="#bios-e-uefi">UEFI</a> e Arranque Seguro (Secure Boot).</td></tr>
    <tr><td>TPM</td><td>Versão 2.0</td><td>O Windows 11 exige um chip TPM. O VirtualBox faz um a fingir.</td></tr>
    <tr><td>ISO</td><td>O ficheiro do Windows 11</td><td>Sem ISO não há nada para arrancar. Vê <a href="#ficheiros-iso">Ficheiros ISO</a>.</td></tr>
  </tbody>
</table></div>

<h2>Passo a passo no VirtualBox</h2>
<p>Os nomes dos botões estão em inglês, como no VirtualBox 7.2. Com o VirtualBox em português aparecem traduzidos.</p>
<ol class="passos">
  <li>Carrega em <b>New</b>.</li>
  <li>Dá um nome à VM, por exemplo <code>SO-Windows</code>, e escolhe o ficheiro ISO do Windows 11.</li>
  <li>Confirma que o tipo é Windows 11 (64-bit).</li>
  <li>Desmarca «Proceed with Unattended Installation», a instalação autónoma. Assim vês o instalador a sério, passo a passo.</li>
  <li>Escolhe a memória e os processadores segundo as regras de cima, e confirma que o EFI está ligado.</li>
  <li>Cria um disco novo dinâmico, com pelo menos 64 GB, e termina.</li>
  <li>Carrega em <b>Start</b>. Quando aparecer «Press any key to boot from CD or DVD», carrega logo numa tecla.</li>
  <li>Segue o instalador do Windows. Quando pedir a chave de produto, diz que não tens.</li>
</ol>
<div class="nota">No VirtualBox 7.0 e 7.1 era ao contrário, e marcavas «Skip Unattended Installation».</div>

<h2>Se o instalador disser que o PC não cumpre os requisitos</h2>
<p>Falta um requisito. Desliga a VM, abre as definições dela (<b>Settings</b>), vai a <b>System</b> e confirma que tem pelo menos 4096 MB de memória e 2 processadores, e que tem EFI, Arranque Seguro e TPM 2.0. Depois liga-a outra vez.</p>

<h2>Truques do VirtualBox</h2>
<ul>
  <li><b>O rato ficou preso na VM?</b> Carrega no <kbd>Ctrl</kbd> do lado direito, a tecla Host do VirtualBox.</li>
  <li><b>O ecrã está pequeno ou não dá para copiar e colar?</b> Instala as Guest Additions, no menu <b>Devices</b> da janela da VM.</li>
  <li><b>Encerra sempre o Windows lá dentro.</b> Desligar a VM à força é como arrancar a ficha da tomada.</li>
</ul>`
    },

    /* ───────────────────────── Instalar um SO ───────────────────────── */
    {
      id: 'ficheiros-iso', cat: 'inst', semana: 2,
      titulo: 'Ficheiros ISO',
      resumo: 'Um ISO é um ficheiro com um disco de instalação inteiro lá dentro, como um DVD num só ficheiro. Descarrega-se sempre do site oficial do SO.',
      html: `
<h2>Um ISO é um disco de instalação num só ficheiro</h2>
<p>Antigamente os SO vinham em CD ou DVD. Hoje vêm num ficheiro com a extensão <code>.iso</code>, que é uma cópia exata desse disco. O ISO sozinho não faz nada. Tens duas maneiras de o usar.</p>
<ul>
  <li>Numa VM, escolhes o ISO no VirtualBox e a VM arranca por ele. Vê <a href="#vm-windows-11">Criar a VM do Windows 11</a>.</li>
  <li>Num PC verdadeiro, gravas o ISO numa pen USB e arrancas o PC pela pen. Vê <a href="#pen-usb-arranque">Pen USB de arranque</a>.</li>
</ul>

<h2>Onde descarregar</h2>
<div class="tabela"><table>
  <thead><tr><th>SO</th><th>Site oficial</th><th>Tamanho aproximado</th><th>O que escolher</th></tr></thead>
  <tbody>
    <tr><td>Windows 11</td><td><a href="https://www.microsoft.com/pt-pt/software-download/windows11" target="_blank" rel="noopener">microsoft.com/pt-pt/software-download/windows11</a></td><td>7 a 9 GB</td><td>A imagem de disco (ISO) para x64, em Português</td></tr>
    <tr><td>Ubuntu</td><td><a href="https://ubuntu.com/download/desktop" target="_blank" rel="noopener">ubuntu.com/download/desktop</a></td><td>6 GB</td><td>A versão com «LTS» no nome</td></tr>
    <tr><td>Linux Mint</td><td><a href="https://linuxmint.com/download.php" target="_blank" rel="noopener">linuxmint.com/download.php</a></td><td>3 GB</td><td>A edição Cinnamon</td></tr>
  </tbody>
</table></div>
<p>Outras versões de Linux, como o Fedora ou o Debian, também têm a página de download no site oficial.</p>

<h2>Windows 11 passo a passo</h2>
<ol class="passos">
  <li>Vai a <a href="https://www.microsoft.com/pt-pt/software-download/windows11" target="_blank" rel="noopener">microsoft.com/pt-pt/software-download/windows11</a>.</li>
  <li>Desce até «Transferir a Imagem de Disco do Windows 11 (ISO) para dispositivos x64».</li>
  <li>No menu, escolhe o Windows 11 e carrega em <b>Transferir Agora</b>.</li>
  <li>Em «Selecione o idioma do produto», escolhe <b>Português</b>, e não Português (Brasil). Carrega em <b>Confirmar</b>.</li>
  <li>Carrega no botão de <b>64 bits</b>. O download começa.</li>
</ol>
<div class="nota">O link só dura 24 horas. Se demorares, pede outro. Na mesma página há a Ferramenta de Criação de Suporte de Dados (Media Creation Tool), que prepara a pen sozinha, mas só serve para o Windows.</div>

<h2>Ubuntu e Linux Mint</h2>
<p>No site do Ubuntu, carrega no botão de download da versão que tem «LTS» no nome. No site do Linux Mint, escolhe a edição Cinnamon e depois um espelho (mirror) num país perto, como Portugal ou Espanha. Um espelho é um servidor que guarda uma cópia do ficheiro.</p>

<div class="seg"><b>Segurança.</b> Descarrega sempre do site oficial. Um ISO de um site qualquer pode trazer um SO com um vírus já instalado.</div>`
    },
    {
      id: 'pen-usb-arranque', cat: 'inst', semana: 2,
      titulo: 'Pen USB de arranque: Ventoy e Rufus',
      resumo: 'Para instalar um SO num PC verdadeiro, gravas o ISO numa pen USB e arrancas o PC por ela. O Rufus grava um ISO na pen. O Ventoy deixa-te ter vários ISO na mesma pen.',
      html: `
<div class="aviso">Os dois programas apagam tudo o que está na pen. Copia antes o que lá tiveres. Para o Windows 11 usa uma pen de 16 GB ou mais.</div>

<h2>O Rufus grava um ISO na pen</h2>
<p>O Rufus (<a href="https://rufus.ie" target="_blank" rel="noopener">rufus.ie</a>) é um programa para Windows que nem precisa de ser instalado. Grava um ISO na pen, e a pen fica a servir só para esse SO. Para mudar de SO, tens de gravar a pen outra vez.</p>
<ol class="passos">
  <li>Liga a pen e abre o Rufus.</li>
  <li>Em Dispositivo, escolhe a pen. Confirma bem o nome, para não apagares outro disco.</li>
  <li>Escolhe o ficheiro ISO.</li>
  <li>Deixa as outras opções como o Rufus as escolheu a partir do ISO.</li>
  <li>Carrega em Iniciar e aceita o aviso de que a pen vai ser apagada.</li>
</ol>
<div class="nota">Com o ISO do Windows 11, o Rufus pergunta se queres tirar requisitos (TPM, Arranque Seguro, 4 GB de RAM) e criar uma conta local, sem conta Microsoft. Dá jeito em PCs antigos.</div>

<h2>O Ventoy aceita vários ISO na mesma pen</h2>
<p>O Ventoy (<a href="https://www.ventoy.net" target="_blank" rel="noopener">ventoy.net</a>) instala-se na pen uma vez. Depois a pen aparece como uma pen normal e basta copiar para lá os ISO, como copias uma foto. Quando arrancas o PC pela pen, aparece um menu com todos os ISO e escolhes um.</p>
<ol class="passos">
  <li>Descarrega o Ventoy e abre o <code>Ventoy2Disk</code>.</li>
  <li>Escolhe a pen e carrega em <b>Install</b>. A pen é apagada, só desta vez.</li>
  <li>Copia os ISO para a pen, por exemplo o Windows 11, o Ubuntu e o Linux Mint.</li>
  <li>Arranca o PC pela pen e escolhe o ISO no menu do Ventoy.</li>
</ol>
<div class="aviso">A primeira vez que o Ventoy arranca num PC com o Arranque Seguro ligado, aparece um ecrã azul para registar a chave do Ventoy. Faz-se uma vez em cada PC e os passos estão no site do Ventoy. Se em vez do ecrã azul aparecer um erro, desliga o Arranque Seguro na UEFI.</div>

<figure class="desenho dois">
<svg class="dg" viewBox="0 0 340 410" role="img" aria-label="O Rufus grava um só ISO na pen, e o PC arranca logo o instalador desse SO">
  <defs><marker id="rufus-seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="ponta" d="M0 0L10 5L0 10z"/></marker></defs>
  <text class="tt" x="170" y="22" text-anchor="middle">Rufus</text>
  <g class="k-app" transform="translate(144 40)"><path class="suave" d="M0 0H38L52 14V64H0Z"/><path class="cor-l" d="M38 0V14H52" stroke-width="1.5"/><text class="cor-t" x="26" y="43" text-anchor="middle">ISO</text></g>
  <text class="t" x="170" y="124" text-anchor="middle">Windows 11</text>
  <line class="seta" x1="170" y1="134" x2="170" y2="174" marker-end="url(#rufus-seta)"/>
  <text class="tm" x="182" y="158">o Rufus grava-o na pen</text>
  <rect x="18" y="192" width="40" height="36" rx="3" fill="#C4CAD0" stroke="#8E979F"/>
  <rect x="28" y="203" width="9" height="6" fill="#5A636B"/><rect x="41" y="203" width="9" height="6" fill="#5A636B"/>
  <rect x="56" y="180" width="266" height="60" rx="10" fill="#39424B" stroke="#59646E"/>
  <g class="k-app"><rect class="cor" x="66" y="190" width="246" height="40" rx="5"/><text class="on" x="189" y="215" text-anchor="middle">Windows 11</text></g>
  <text class="tm" x="170" y="260" text-anchor="middle">A pen fica só com o Windows 11.</text>
  <line class="seta" x1="170" y1="270" x2="170" y2="296" marker-end="url(#rufus-seta)"/>
  <text class="tm" x="182" y="288">arrancas o PC pela pen</text>
  <rect x="70" y="300" width="200" height="88" rx="6" fill="#20262C" stroke="#59646E" stroke-width="2"/>
  <rect x="160" y="388" width="20" height="10" fill="#59646E"/><rect x="136" y="398" width="68" height="6" rx="3" fill="#59646E"/>
  <rect x="76" y="306" width="188" height="76" fill="#1D4F91"/>
  <rect x="96" y="318" width="148" height="52" rx="3" fill="#F3F5F7"/>
  <text x="170" y="339" text-anchor="middle" fill="#1F2328" font-size="11" font-weight="600">Instalar o Windows 11</text>
  <rect x="200" y="351" width="36" height="12" rx="2" fill="#2F64D6"/>
</svg>
<svg class="dg" viewBox="0 0 340 410" role="img" aria-label="No Ventoy copias vários ISO para a pen, e o PC mostra um menu para escolheres um">
  <defs><marker id="ventoy-seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path class="ponta" d="M0 0L10 5L0 10z"/></marker></defs>
  <text class="tt" x="170" y="22" text-anchor="middle">Ventoy</text>
  <g class="k-app" transform="translate(54 40)"><path class="suave" d="M0 0H38L52 14V64H0Z"/><path class="cor-l" d="M38 0V14H52" stroke-width="1.5"/><text class="cor-t" x="26" y="43" text-anchor="middle">ISO</text></g>
  <g class="k-fw" transform="translate(144 40)"><path class="suave" d="M0 0H38L52 14V64H0Z"/><path class="cor-l" d="M38 0V14H52" stroke-width="1.5"/><text class="cor-t" x="26" y="43" text-anchor="middle">ISO</text></g>
  <g class="k-so" transform="translate(234 40)"><path class="suave" d="M0 0H38L52 14V64H0Z"/><path class="cor-l" d="M38 0V14H52" stroke-width="1.5"/><text class="cor-t" x="26" y="43" text-anchor="middle">ISO</text></g>
  <text class="t" x="80" y="124" text-anchor="middle">Windows 11</text>
  <text class="t" x="170" y="124" text-anchor="middle">Ubuntu</text>
  <text class="t" x="260" y="124" text-anchor="middle">Linux Mint</text>
  <line class="seta" x1="170" y1="134" x2="170" y2="174" marker-end="url(#ventoy-seta)"/>
  <text class="tm" x="182" y="158">copias os ISO para a pen</text>
  <rect x="18" y="192" width="40" height="36" rx="3" fill="#C4CAD0" stroke="#8E979F"/>
  <rect x="28" y="203" width="9" height="6" fill="#5A636B"/><rect x="41" y="203" width="9" height="6" fill="#5A636B"/>
  <rect x="56" y="180" width="266" height="60" rx="10" fill="#39424B" stroke="#59646E"/>
  <rect x="66" y="190" width="52" height="40" rx="5" fill="#6B7680"/>
  <text x="92" y="214" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700">Ventoy</text>
  <g class="k-app"><rect class="cor" x="124" y="190" width="52" height="40" rx="5"/><text class="on" x="150" y="214" text-anchor="middle" font-size="11">Win 11</text></g>
  <g class="k-fw"><rect class="cor" x="182" y="190" width="52" height="40" rx="5"/><text class="on" x="208" y="214" text-anchor="middle" font-size="11">Ubuntu</text></g>
  <g class="k-so"><rect class="cor" x="240" y="190" width="52" height="40" rx="5"/><text class="on" x="266" y="214" text-anchor="middle" font-size="11">Mint</text></g>
  <text class="tm" x="170" y="260" text-anchor="middle">Cabem mais ISO no espaço que sobra.</text>
  <line class="seta" x1="170" y1="270" x2="170" y2="296" marker-end="url(#ventoy-seta)"/>
  <text class="tm" x="182" y="288">arrancas o PC pela pen</text>
  <rect x="70" y="300" width="200" height="88" rx="6" fill="#20262C" stroke="#59646E" stroke-width="2"/>
  <rect x="160" y="388" width="20" height="10" fill="#59646E"/><rect x="136" y="398" width="68" height="6" rx="3" fill="#59646E"/>
  <rect x="76" y="306" width="188" height="76" fill="#0B0E11"/>
  <text x="170" y="320" text-anchor="middle" fill="#9AA5B1" font-size="10">Ventoy</text>
  <rect x="84" y="327" width="172" height="15" fill="#2F64D6"/>
  <g class="mono" font-size="11" fill="#E3E9EE"><text x="92" y="338" fill="#FFFFFF">Windows 11.iso</text><text x="92" y="355">Ubuntu.iso</text><text x="92" y="372">Linux Mint.iso</text></g>
</svg>
<figcaption>O Rufus grava um só ISO e a pen fica só com esse SO. No Ventoy copias vários ISO para a pen e escolhes um no menu quando o PC arranca.</figcaption>
</figure>

<h2>Qual escolher</h2>
<div class="tabela"><table>
  <thead><tr><th></th><th>Rufus</th><th>Ventoy</th></tr></thead>
  <tbody>
    <tr><td>ISO por pen</td><td>Um</td><td>Vários</td></tr>
    <tr><td>Mudar de SO</td><td>Gravar a pen outra vez</td><td>Copiar outro ficheiro</td></tr>
    <tr><td>Apaga a pen</td><td>Sempre que gravas</td><td>Só quando instalas o Ventoy</td></tr>
    <tr><td>Windows 11</td><td>Pergunta se queres tirar os requisitos e criar uma conta local</td><td>Salta os requisitos de hardware sozinho</td></tr>
    <tr><td>Corre em</td><td>Windows</td><td>Windows e Linux</td></tr>
    <tr><td>Melhor para</td><td>Instalar um SO num PC</td><td>Técnicos que querem uma pen com vários SO</td></tr>
  </tbody>
</table></div>

<h2>Arrancar o PC pela pen</h2>
<p>Liga a pen e liga o PC. Logo no início carrega na tecla do <b>menu de arranque</b> (boot menu) e escolhe a pen. A tecla depende da marca.</p>
<div class="tabela"><table>
  <thead><tr><th>Marca</th><th>Menu de arranque</th><th>Entrar na BIOS/UEFI</th></tr></thead>
  <tbody>
    <tr><td>Dell</td><td>F12</td><td>F2</td></tr>
    <tr><td>HP</td><td>F9 (ou Esc para ver todos os menus)</td><td>F10</td></tr>
    <tr><td>Lenovo</td><td>F12</td><td>F1 (ThinkPad) ou F2</td></tr>
    <tr><td>Acer</td><td>F12 (às vezes tem de ser ligado na BIOS)</td><td>F2</td></tr>
    <tr><td>ASUS</td><td>F8 (motherboards) ou Esc (portáteis)</td><td>Del (motherboards) ou F2 (portáteis)</td></tr>
    <tr><td>MSI</td><td>F11</td><td>Del</td></tr>
    <tr><td>Gigabyte</td><td>F12</td><td>Del</td></tr>
  </tbody>
</table></div>
<p>São as teclas mais comuns. Confirma no ecrã que aparece quando o PC liga. Também podes pôr a pen primeiro na ordem de arranque (boot order) da <a href="#bios-e-uefi">BIOS/UEFI</a>.</p>`
    }
  ],
  glossario: [
    { termo: 'Anfitrião', en: 'Host', def: 'O SO do computador verdadeiro, onde corre o hipervisor.', artigo: 'maquinas-virtuais' },
    { termo: 'Aplicação', en: 'App', def: 'Um programa que usas, como o Chrome ou o Word. Para usar o hardware, pede tudo ao SO.', artigo: 'o-que-e-um-so' },
    { termo: 'Arranque Seguro', en: 'Secure Boot', def: 'Função da UEFI que só deixa arrancar carregadores de arranque com uma assinatura digital de confiança.', artigo: 'bios-e-uefi' },
    { termo: 'BIOS', def: 'Basic Input/Output System. O firmware antigo da motherboard. Testa as peças e arranca o SO. Usa-se só com o teclado.', artigo: 'bios-e-uefi' },
    { termo: 'Carregador de arranque', en: 'Bootloader', def: 'Pequeno programa no disco que a BIOS/UEFI corre para pôr o SO a arrancar. O Windows usa o Windows Boot Manager e o Linux costuma usar o GRUB.', artigo: 'bios-e-uefi' },
    { termo: 'Convidado', en: 'Guest', def: 'O SO que corre dentro de uma máquina virtual.', artigo: 'maquinas-virtuais' },
    { termo: 'CPU', def: 'Central Processing Unit, o processador. Executa os programas. Mede-se em núcleos e GHz.', artigo: 'cpu-ram-disco' },
    { termo: 'Disco dinâmico', en: 'Dynamically allocated', def: 'Disco de uma VM cujo ficheiro começa pequeno e cresce à medida que a VM o enche.', artigo: 'vm-windows-11' },
    { termo: 'Espelho', en: 'Mirror', def: 'Servidor que guarda uma cópia dos ficheiros de um site, para os downloads serem mais rápidos.', artigo: 'ficheiros-iso' },
    { termo: 'Firmware', def: 'Programa gravado num chip de uma peça. A BIOS e a UEFI são o firmware da motherboard.', artigo: 'bios-e-uefi' },
    { termo: 'Guest Additions', def: 'Extras do VirtualBox que se instalam dentro da VM. Com eles, o ecrã ajusta-se à janela e passa a haver copiar e colar e pastas partilhadas.', artigo: 'vm-windows-11' },
    { termo: 'HDD', def: 'Hard Disk Drive, o disco rígido. Tem pratos magnéticos a girar. É grande e barato, mas lento.', artigo: 'cpu-ram-disco' },
    { termo: 'Hardware', def: 'As peças do computador, as que se podem tocar. O CPU, a RAM, o disco, a motherboard, o teclado e o ecrã são hardware.', artigo: 'cpu-ram-disco' },
    { termo: 'Hipervisor', en: 'Hypervisor', def: 'Programa que cria e gere máquinas virtuais. O VirtualBox é um hipervisor.', artigo: 'maquinas-virtuais' },
    { termo: 'Instalação autónoma', en: 'Unattended installation', def: 'O VirtualBox instala o SO sozinho, sem perguntas. Nas aulas desligamos esta opção para ver o instalador.', artigo: 'vm-windows-11' },
    { termo: 'ISO', def: 'Ficheiro com um disco de instalação inteiro lá dentro, como um DVD num só ficheiro. O nome vem da norma ISO 9660, que é a dos CD.', artigo: 'ficheiros-iso' },
    { termo: 'Máquina virtual (VM)', en: 'Virtual machine', def: 'Um computador feito por um programa. As peças são a fingir, mas o SO é a sério.', artigo: 'maquinas-virtuais' },
    { termo: 'Menu de arranque', en: 'Boot menu', def: 'Lista que aparece quando carregas numa tecla (F12, F9…) ao ligar o PC. Serve para escolher de onde arrancar.', artigo: 'pen-usb-arranque' },
    { termo: 'Motherboard', def: 'A placa-mãe, onde se ligam o CPU, a RAM, os discos e o resto.', artigo: 'motherboard' },
    { termo: 'Núcleo', en: 'Core', def: 'Cada uma das unidades de trabalho do CPU. Com mais núcleos, o CPU faz mais coisas ao mesmo tempo.', artigo: 'cpu-ram-disco' },
    { termo: 'Ordem de arranque', en: 'Boot order', def: 'A lista, na BIOS/UEFI, dos sítios onde o PC procura um SO, como o disco, a pen USB ou a rede.', artigo: 'bios-e-uefi' },
    { termo: 'Pen de arranque', en: 'Bootable USB', def: 'Pen USB com um ISO gravado, pela qual o PC consegue arrancar para instalar um SO.', artigo: 'pen-usb-arranque' },
    { termo: 'RAM', def: 'Random Access Memory, a memória de trabalho. Guarda o que está a ser usado agora e fica vazia quando o PC desliga.', artigo: 'cpu-ram-disco' },
    { termo: 'Rufus', def: 'Programa para Windows que grava um ISO numa pen USB.', artigo: 'pen-usb-arranque' },
    { termo: 'Sistema operativo (SO)', en: 'Operating system (OS)', def: 'O programa que gere o hardware e o reparte pelas aplicações, como o Windows, o Linux ou o Android.', artigo: 'o-que-e-um-so' },
    { termo: 'Software', def: 'Os programas do computador, que não se podem tocar. O SO e as aplicações são software, e dizem ao hardware o que fazer.', artigo: 'o-que-e-um-so' },
    { termo: 'SSD', def: 'Solid State Drive. Disco feito de chips de memória, sem peças a mexer. É muito mais rápido do que um HDD.', artigo: 'cpu-ram-disco' },
    { termo: 'TPM', def: 'Trusted Platform Module. Chip de segurança que guarda chaves. O Windows 11 exige a versão 2.0.', artigo: 'vm-windows-11' },
    { termo: 'UEFI', def: 'Unified Extensible Firmware Interface. O firmware moderno da motherboard, que substituiu a BIOS. Pode ter rato e tem Arranque Seguro.', artigo: 'bios-e-uefi' },
    { termo: 'Ventoy', def: 'Programa que prepara uma pen USB para arrancar vários ISO copiados para ela.', artigo: 'pen-usb-arranque' },
    { termo: 'VirtualBox', def: 'O hipervisor da Oracle que usamos nas aulas. É de tipo 2, ou seja, instala-se num SO normal.', artigo: 'maquinas-virtuais' },
    { termo: 'Virtualização', en: 'Virtualization', def: 'Função do CPU (Intel VT-x ou AMD-V) que os hipervisores usam. Liga-se na BIOS/UEFI e, sem ela, o VirtualBox não corre VM.', artigo: 'bios-e-uefi' }
  ]
};
