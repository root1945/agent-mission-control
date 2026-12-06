(function () {
  'use strict';

  const E = (titulo, texto, aviso) => ({ titulo, texto, aviso: !!aviso });

  const AJUDA = {
    'seletor-sessao': E('Seletor de sessão', 'Abre a lista das sessões ativas para você pular direto para uma delas. Dá para buscar por título, máquina ou projeto. Sessões arquivadas não aparecem aqui.'),
    'inicio': E('Tela inicial', 'Volta para a sua tela inicial. Por padrão é a Fleet; você troca isso com o botão "Set as home" que existe em várias telas.'),
    'menu-sessions': E('Menu Sessions', 'Sete jeitos diferentes de olhar para todas as suas sessões: cartões, tabela, galáxia, calendário, impressões digitais, anéis e ritmo.'),
    'menu-health': E('Menu Health', 'O que pode precisar da sua atenção: arquivos que dão trabalho, arquivos não salvos, chaves expostas, comportamento geral dos agentes, comparação de uma falha e comandos que jogaram trabalho fora.'),
    'menu-improve': E('Menu Improve', 'Para onde vai o gasto e o que mudar para melhorar: economia, playbooks, arquivos de instrução, ideias de hooks e busca de tarefas repetidas.'),
    'menu-system': E('Menu System', 'A parte administrativa: computadores conectados, organização em projetos, uso ao longo do tempo e o registro do que foi alterado pelo painel.'),

    'visao-fleet': E('Fleet', 'Todas as sessões de todos os projetos, um cartão para cada. É a visão do dia a dia: clique num cartão para abrir a sessão e ver os agentes dela.'),
    'visao-table': E('Table', 'As mesmas sessões da Fleet em forma de tabela. Clique no título de uma coluna para ordenar por custo, duração, erros e assim por diante.'),
    'visao-constellation': E('Galaxy', 'Um mapa: cada computador é um sol e cada sessão é uma estrela em volta dele. Estrela maior = sessão mais cara; a cor indica a faixa de preço do modelo. Arraste, use a rolagem para aproximar e clique para abrir.'),
    'visao-calendar': E('Calendar', 'Os últimos 12 meses, um quadradinho por dia. Quanto mais forte a cor, mais sessões (ou custo, erros, agentes) naquele dia. Bom para ver quando você trabalhou mais.'),
    'visao-fingerprints': E('Fingerprints', 'Um ladrilho por sessão, da mais nova para a mais antiga. Barras altas são trechos movimentados e barras vermelhas são trechos com erro. Serve para bater o olho e achar a sessão que destoa das outras.'),
    'visao-rings': E('Rings', 'Um disco por projeto, com um anel por semana (as últimas 10). A cor do anel mostra quantas execuções tiveram problema naquela semana: verde poucas, amarelo algumas, vermelho muitas, cinza sem dados suficientes.'),
    'visao-rhythm': E('Rhythm', 'Um relógio que mostra em quais horas do dia você costuma iniciar sessões e como elas terminaram. Traço mais comprido = mais sessões naquela hora.'),
    'visao-trouble': E('Trouble files', 'Os arquivos em que seus agentes mais tropeçam: sessões que mexeram neles e acabaram em erro, repetição ou travamento. A taxa só aparece depois de o arquivo ter sido tocado pelo menos 5 vezes.'),
    'visao-unsaved': E('Unsaved', 'Arquivos criados pelos agentes que o git nunca viu: se o disco deste computador sumisse, eles sumiriam junto. É só uma lista; o painel nunca salva, move ou apaga esses arquivos.'),
    'visao-leaks': E('Secrets', 'Um alarme de fumaça para chaves e senhas em arquivos que os agentes escreveram. Só reconhece formatos conhecidos (AWS, GitHub, Slack, Stripe, Google, chaves privadas e tokens de login). Não substitui uma revisão de segurança.'),
    'visao-flows': E('Flows', 'Como os seus agentes se comportam no conjunto: quais tipos de subagent são mais usados, com que frequência dão certo, quanto tempo levam e quanto custam.'),
    'visao-divergence': E('Divergence', 'Coloca uma sessão que falhou ao lado da última parecida que deu certo e mostra o passo exato em que as duas pararam de concordar. Esta tela é preenchida pelo botão "compare with last successful run" de uma sessão com falha.'),
    'visao-graveyard': E('Graveyard', 'Procura nas sessões quatro comandos que jogam trabalho fora: git reset --hard, git revert, git checkout -- arquivo e git restore. Mostra onde e quando aconteceram.'),
    'visao-economics': E('Economics', 'Para onde vai cada dólar: reler o contexto, guardar o contexto, a resposta de fato e a entrada nova. Todos os valores são estimativas.'),
    'visao-playbooks': E('Playbooks', 'O painel estuda as sessões recentes e aponta padrões, como um tipo de subagent que falha muito ou que usa um modelo caro sem precisar. Cada achado pode virar uma regra escrita no CLAUDE.md do repositório.', true),
    'visao-brain': E('Brain', 'Os arquivos de instrução e memória que os seus agentes leem ao começar (CLAUDE.md, AGENTS.md e outros). Editar aqui muda o comportamento de todas as próximas sessões.', true),
    'visao-hookprops': E('Hook ideas', 'Sugestões de hooks (comandos que o computador roda sozinho em certos momentos) baseadas no seu histórico. O painel só mostra o texto; quem instala é você.'),
    'visao-dejavu': E('Deja Vu', 'Uma busca nas tarefas que você já delegou a subagents. Digite o que pretende pedir e veja pedidos parecidos e como cada um terminou.'),
    'visao-machines': E('Machines', 'Um cartão por computador que envia sessões para este painel, com endereço, quantidade de sessões e custo estimado. Com um só computador, aparece só ele.'),
    'visao-projects': E('Projects', 'Um quadro para organizar sessões em projetos com cores. Crie um projeto e arraste as sessões para dentro dele. Isso só organiza a visualização; não mexe nos seus arquivos.'),
    'visao-usage': E('Usage', 'Gráfico do uso ao longo do tempo: custo estimado, tokens, agentes ou sessões, por dia, semana, mês ou ano.'),
    'visao-audit': E('Audit', 'O registro de tudo que foi alterado através deste painel: edições de arquivos de instrução, itens resolvidos e playbooks salvos.'),

    'v-board': E('Board', 'O mapa da sessão: o orquestrador à esquerda e um cartão para cada subagent, ligados por linhas com a tarefa que foi delegada. É a tela para ver quem está fazendo o quê agora.'),
    'v-story': E('Story', 'A sessão contada como uma história: o que você pediu, o que o agente respondeu e blocos resumindo a atividade entre uma coisa e outra.'),
    'v-lanes': E('Lanes', 'Uma coluna por agente, com um cartãozinho para cada acontecimento: mensagem, uso de ferramenta, resultado, subagent chamado.'),
    'v-waterfall': E('Waterfall', 'Uma lista em árvore: cada agente e, embaixo dele, cada ferramenta que usou, com uma barra mostrando quando começou e quanto demorou.'),
    'v-costflow': E('$ Flow', 'Mostra como o custo estimado da sessão se divide entre o orquestrador e os subagents, do mais caro para o mais barato.'),
    'v-timeline': E('Timeline', 'Uma linha do tempo com uma faixa por agente. Cada bloco é uma ferramenta em uso, com a largura proporcional ao tempo que levou; vermelho é erro. Clique num bloco para ir até aquele momento.'),

    'busca': E('Busca geral', 'Procura um texto dentro de todas as sessões guardadas, de todos os computadores conectados.'),
    'exportar': E('Exportar replay', 'Baixa a sessão aberta como um único arquivo HTML que funciona sem o painel. Cuidado ao compartilhar: o arquivo leva a sessão inteira, com código, caminhos de pastas e tudo que foi colado no terminal.', true),
    'sino': E('Notificações', 'Avisos do painel, como uma sessão que terminou. O número vermelho é a quantidade de avisos ainda não vistos.'),
    'notif-limpar': E('Limpar notificações', 'Apaga a lista de avisos do sino. Não afeta nenhuma sessão.'),
    'indicador-vivo': E('Indicador ao vivo', 'Bolinha verde com "live" significa que a tela está acompanhando a sessão em tempo real. Sem o verde, você está vendo um momento do passado.'),
    'ao-vivo': E('LIVE', 'Liga o acompanhamento em tempo real: a tela volta para o momento atual e segue atualizando sozinha.'),
    'reproduzir': E('Reproduzir', 'Passa a sessão como um vídeo, do começo ao fim, para você rever o que aconteceu.'),
    'velocidade': E('Velocidade', 'A velocidade da reprodução: 1×, 4× ou 16× mais rápido que o tempo real.'),
    'linha-tempo': E('Barra de tempo', 'Arraste para voltar ou avançar para qualquer momento da sessão. Os números ao lado mostram em qual acontecimento você está e quantos existem.'),
    'fechar-detalhe': E('Fechar detalhe', 'Fecha o painel com o texto completo do acontecimento selecionado. A tecla Esc faz o mesmo.'),
    'comparar-falha': E('Comparar com a última que deu certo', 'Abre a tela Divergence com esta sessão ao lado da última parecida que funcionou, para mostrar onde as duas se separaram.'),

    'filtro-tipo-all': E('Filtro: todas', 'Mostra as sessões de todas as ferramentas.'),
    'filtro-tipo-claude': E('Filtro: Claude', 'Mostra só as sessões do Claude Code.'),
    'filtro-tipo-codex': E('Filtro: Codex', 'Mostra só as sessões do Codex.'),
    'filtro-tipo-otel': E('Filtro: OTLP', 'Mostra só as sessões de outros programas de agentes que enviam dados para este painel pelo padrão OpenTelemetry.'),
    'filtro-arq-hide': E('Filtro: ativas', 'Mostra só as sessões que você não arquivou.'),
    'filtro-arq-only': E('Filtro: arquivadas', 'Mostra só as sessões que você arquivou.'),
    'filtro-arq-all': E('Filtro: ativas e arquivadas', 'Mostra todas as sessões, arquivadas ou não.'),
    'filtro-projeto': E('Filtro por projeto', 'Mostra só as sessões de um dos projetos que você criou na tela Projects, ou só as que ainda não têm projeto.'),
    'filtro-maquina': E('Filtro por computador', 'Mostra só as sessões que rodaram num computador específico.'),

    'card-sessao': E('Cartão de sessão', 'Uma sessão de trabalho. Mostra onde rodou, os modelos usados, quantos agentes participaram, quantos acontecimentos e usos de ferramenta houve, a duração, os tokens de entrada e saída, o custo estimado e os erros. Clique para abrir.'),
    'card-arquivar': E('Arquivar', 'Tira esta sessão da lista principal. Ela não é apagada: continua disponível no filtro "Archived".'),
    'card-desarquivar': E('Arquivar ou desarquivar', 'Tira esta sessão da lista principal ou a traz de volta. Nada é apagado.'),
    'card-menu': E('Mais opções', 'Abre um menu para colocar a sessão num projeto, fixá-la no topo, arquivá-la ou escrever uma anotação.'),
    'card-renomear': E('Renomear', 'Dá um nome seu para esta sessão, só dentro do painel. Não muda nada nos arquivos da sessão.'),
    'card-proj': E('Escolher projeto', 'Coloca a sessão neste projeto (ou em nenhum). Serve só para organizar o painel.'),
    'card-pin': E('Fixar', 'Mantém esta sessão no começo da lista, ou solta se já estiver fixada.'),
    'card-archive': E('Arquivar', 'Esconde a sessão da lista principal, ou traz de volta se já estiver arquivada. Nada é apagado.'),
    'card-note': E('Anotação', 'Guarda um lembrete seu sobre esta sessão. Fica só neste painel.'),

    'agente-orquestrador': E('Orquestrador', 'O agente principal, aquele com quem você conversa. Ele distribui tarefas para os subagents. O cartão mostra acontecimentos (ev), tokens de saída (out), tempo, custo estimado, erros, as últimas falas e as ferramentas mais usadas.'),
    'agente-subagent': E('Subagent', 'Um ajudante chamado pelo orquestrador para uma tarefa específica, descrita logo abaixo do nome. O cartão mostra acontecimentos (ev), tokens de saída (out), tempo, custo estimado, erros e as ferramentas mais usadas. Clique para ver os detalhes.'),
    'estado-working': E('WORKING', 'O agente está trabalhando: houve atividade nos últimos 20 segundos.'),
    'estado-done': E('DONE', 'O subagent terminou a tarefa e devolveu o resultado ao orquestrador.'),
    'estado-idle': E('IDLE', 'O agente está parado, sem atividade recente e sem nada pendente.'),
    'estado-failed': E('FAILED', 'A última coisa que o agente tentou deu erro e ele não se recuperou.'),
    'estado-stalled': E('STALLED', 'Há uma ferramenta chamada há mais de 2 minutos sem resposta. No orquestrador isso costuma ser normal: ele está só esperando os subagents terminarem. Num subagent, pode ser um comando demorado ou travado.'),
    'estado-retrying': E('RETRYING', 'O agente recebeu um erro e está tentando de novo a mesma ferramenta. Se continuar assim por 10 minutos, passa a aparecer como FAILED.'),
    'foco': E('Modo foco', 'Com muitos subagents, o painel esconde os que já terminaram ou estão parados. Este botão mostra todos, ou volta a esconder.'),

    'evento-user-text': E('Evento: user', 'Mensagens escritas por você. Clique para esconder ou mostrar esse tipo na lista.'),
    'evento-user-queued': E('Evento: queued', 'Mensagens que você enviou enquanto o agente ainda trabalhava e ficaram na fila. Clique para esconder ou mostrar.'),
    'evento-assistant-text': E('Evento: reply', 'Respostas em texto do agente. Clique para esconder ou mostrar.'),
    'evento-tool-call': E('Evento: tool', 'O agente usando uma ferramenta: ler arquivo, rodar comando, buscar. Clique para esconder ou mostrar.'),
    'evento-tool-result': E('Evento: result', 'O que a ferramenta devolveu para o agente. Clique para esconder ou mostrar.'),
    'evento-spawn': E('Evento: spawn', 'O orquestrador chamando um subagent. Clique para esconder ou mostrar.'),
    'evento-spawn-result': E('Evento: return', 'Um subagent devolvendo o resultado ao orquestrador. Clique para esconder ou mostrar.'),

    'definir-inicio': E('Definir como tela inicial', 'Faz desta tela a primeira que aparece quando você abre o painel. Clicar de novo desfaz.'),
    'card-maquina': E('Cartão de computador', 'Um computador que envia sessões para este painel: nome, endereços na rede, quantas sessões e agentes já rodou e o custo estimado.'),
    'ladrilho-sessao': E('Ladrilho de sessão', 'O resumo visual de uma sessão: a altura das barras mostra quanta atividade houve em cada trecho e o vermelho marca erros. Clique para abrir a sessão.'),
    'card-aneis': E('Disco de projeto', 'O histórico de um projeto em anéis semanais, do centro (10 semanas atrás) para a borda (agora). Passe o mouse num anel para ver os números; clique para ver o projeto na Fleet.'),
    'bloco-total': E('Total', 'Um número resumido do período ou da seleção atual. Valores em dólar são sempre estimativas.'),
    'chip-projeto': E('Sessão no quadro', 'Uma sessão. Arraste para a coluna de um projeto para organizá-la.'),
    'novo-projeto': E('Novo projeto', 'Cria um projeto com nome e cor para agrupar sessões no painel. Não cria pasta nem mexe em arquivos.'),
    'atualizar': E('Atualizar', 'Refaz as contas desta tela com os dados mais recentes.'),
    'copiar': E('Copiar', 'Copia este texto ou caminho para a área de transferência.'),
    'tamanho-ladrilho': E('Tamanho dos ladrilhos', 'Muda o tamanho dos ladrilhos: menores para ver mais sessões de uma vez, maiores para ver mais detalhe.'),
    'periodo': E('Período do gráfico', 'Agrupa o gráfico por dia, semana, mês ou ano.'),
    'metrica-sessions': E('Medida: sessões', 'Faz a tela contar a quantidade de sessões.'),
    'metrica-cost': E('Medida: custo', 'Faz a tela mostrar o custo estimado em dólares.'),
    'metrica-errors': E('Medida: erros', 'Faz a tela contar os erros que aconteceram.'),
    'metrica-agents': E('Medida: agentes', 'Faz a tela contar quantos agentes rodaram.'),
    'metrica-tokens': E('Medida: tokens', 'Faz a tela mostrar o volume de texto processado, medido em tokens.'),
    'metrica-topo': E('Medida: gasto no modelo mais caro', 'Faz a tela mostrar quanto do gasto foi nos modelos mais caros.'),
    'metrica-problema': E('Medida: taxa de problema', 'Faz a tela mostrar a parcela das sessões que tiveram erro, repetição ou travamento.'),
    'filtro-auditoria': E('Filtro do registro', 'Mostra só um tipo de alteração no registro de atividade.'),
    'alerta-diario': E('Alerta diário', 'Um valor em dólares por dia. Passando dele, o painel avisa você. É só um aviso: não bloqueia nem interrompe nada.'),

    'pb-sessao': E('Abrir a sessão', 'Abre a sessão em que este padrão foi observado.'),
    'pb-regra': E('Transformar em regra', 'Escreve este aprendizado como uma regra no CLAUDE.md ou AGENTS.md do repositório, para as próximas sessões seguirem. Isso altera um arquivo do seu projeto.', true),
    'pb-resolver': E('Marcar como resolvido', 'Tira este achado da lista porque você já cuidou dele.'),
    'pb-dispensar': E('Dispensar', 'Tira este achado da lista porque não interessa.'),
    'pb-gerar': E('Gerar playbook', 'Monta um texto de instruções a partir do seu histórico, para você revisar e copiar.'),
    'ordem-commit': E('Commit aqui', 'Faz um git commit desta regra no repositório, só neste computador. Isso grava no histórico do seu projeto.', true),
    'ordem-push': E('Enviar ao remoto', 'Faz um git push: envia tudo que está commitado nesta branch para o repositório compartilhado. Isso sai do seu computador.', true),
    'ordem-aposentar': E('Aposentar regra', 'Remove o bloco desta regra de todos os arquivos em que foi escrita e a esquece.', true),
    'ordem-plantar': E('Plantar regra', 'Escreve a regra nos arquivos de instrução escolhidos. Antes de alterar, o painel guarda uma cópia do arquivo.', true),
    'ordem-revisada': E('Regra revisada', 'Marca que você conferiu esta regra e ela continua valendo.'),
    'ordem-compartilhar': E('Ver onde compartilhar', 'Verifica o estado do git para dizer se esta regra pode ser commitada e enviada.'),
    'salvar': E('Salvar', 'Grava no disco o que você editou. O painel guarda uma cópia da versão anterior.', true),
    'apagar': E('Apagar', 'Apaga este item do painel.', true),
    'historico': E('Histórico', 'Mostra as versões anteriores deste arquivo guardadas pelo painel.'),
    'restaurar': E('Restaurar', 'Troca o arquivo atual por esta versão anterior.', true),
    'pb-resolver-tudo': E('Resolver por mim', 'Dispensa sozinho os achados que são só informativos e monta, para os demais, uma lista de ações em linguagem simples. Só mexe na lista deste painel.'),
    'filtro-triagem': E('Filtro dos achados', 'Escolhe quais achados aparecem: os que ainda estão abertos, os resolvidos, os dispensados ou todos. O número ao lado é a quantidade.'),
    'ordens-visao': E('Modo de ver as regras', 'Alterna entre a lista das regras já escritas e um quadro mostrando em quais projetos cada uma está presente.'),
    'nova-ordem': E('Nova regra', 'Abre o editor para escrever uma regra do zero. Nada é gravado até você escolher onde plantá-la e confirmar.'),
    'novo-playbook': E('Playbook em branco', 'Abre o editor com um playbook vazio para você escrever suas próprias instruções.'),
    'marcar-tudo': E('Marcar tudo como tratado', 'Marca todos os itens desta lista como resolvidos, de uma vez. Só mexe na lista deste painel.'),
    'ensaiar': E('Ensaiar no histórico', 'Testa a regra contra as sessões que você já rodou, antes de ela valer para as próximas. Só lê; nada é escrito.'),
    'alternar-todos': E('Marcar ou desmarcar todos', 'Marca ou desmarca de uma vez todos os lugares onde a regra pode ser escrita.'),
    'adicionar-pasta': E('Adicionar pasta', 'Acrescenta outra pasta de projeto deste computador à lista de lugares onde a regra pode ser escrita.'),
    'fechar': E('Fechar', 'Fecha esta janela sem alterar nada.'),

    'ajuda-chave': E('Ajuda', 'Liga ou desliga os selos "?" que explicam cada botão e cartão. Selo amarelo com "!" marca um botão que altera arquivos ou envia algo para fora.'),
  };

  const POR_ID = {
    spickerBtn: 'seletor-sessao', navHome: 'inicio', viewBoard: 'v-board', viewStory: 'v-story', viewLanes: 'v-lanes',
    viewWaterfall: 'v-waterfall', viewCost: 'v-costflow', viewTimeline: 'v-timeline', deepSearchBtn: 'busca',
    exportBtn: 'exportar', notifClear: 'notif-limpar', liveBtn: 'ao-vivo', playBtn: 'reproduzir', speed: 'velocidade',
    scrub: 'linha-tempo', 'd-close': 'fechar-detalhe', bell: 'sino', projSel: 'filtro-projeto', machineSel: 'filtro-maquina',
    failCompareBtn: 'comparar-falha', ajudaChave: 'ajuda-chave', brainHist: 'historico', pbeDelete: 'apagar',
    handleAll: 'pb-resolver-tudo', dirNew: 'nova-ordem', pbNew: 'novo-playbook', hmResolve: 'marcar-tudo',
    dcRehearse: 'ensaiar', dcAll: 'alternar-todos', dcRootAddBtn: 'adicionar-pasta', pbeSaveAs: 'salvar',
  };
  const ESTADOS = ['working', 'done', 'idle', 'failed', 'stalled', 'retrying'];
  const ROTULO_EVENTO = { user: 'user-text', queued: 'user-queued', reply: 'assistant-text', tool: 'tool-call', result: 'tool-result', spawn: 'spawn', return: 'spawn-result' };
  const POR_CLASSE = [
    ['fcard-arch', 'card-arquivar'], ['fc-arch', 'card-arquivar'], ['row-arch', 'card-desarquivar'], ['fcard-menu', 'card-menu'], ['row-menu', 'card-menu'],
    ['row-rename', 'card-renomear'], ['fcard', 'card-sessao'], ['mcard', 'card-maquina'], ['fp-tile', 'ladrilho-sessao'],
    ['ring-card', 'card-aneis'], ['utile', 'bloco-total'], ['pchip', 'chip-projeto'], ['home-btn', 'definir-inicio'],
    ['prune-chip', 'foco'], ['live-pill', 'indicador-vivo'], ['pbi-open', 'pb-sessao'], ['pbi-directive', 'pb-regra'],
    ['pbi-resolve', 'pb-resolver'], ['pbi-dismiss', 'pb-dispensar'], ['pb-gen', 'pb-gerar'], ['dg-push', 'ordem-push'],
    ['dg-commit', 'ordem-commit'], ['dir-retire', 'ordem-aposentar'], ['dir-reviewed', 'ordem-revisada'],
    ['dir-git-check', 'ordem-compartilhar'], ['bh-restore', 'restaurar'], ['pbe-del', 'apagar'],
  ];
  const POR_TEXTO = {
    '↻ refresh': 'atualizar', '↻ re-study': 'atualizar', '↻ refresh index': 'atualizar', '↻ re-check': 'atualizar',
    '+ new project': 'novo-projeto', 'small': 'tamanho-ladrilho', 'medium': 'tamanho-ladrilho', 'large': 'tamanho-ladrilho',
    'day': 'periodo', 'week': 'periodo', 'month': 'periodo', 'year': 'periodo',
    'sessions': 'metrica-sessions', 'cost': 'metrica-cost', 'errors': 'metrica-errors', 'agents': 'metrica-agents',
    'tokens': 'metrica-tokens', 'top-tier $': 'metrica-topo', 'top-tier spend': 'metrica-topo', 'trouble rate': 'metrica-problema',
    'all': 'filtro-auditoria', 'config edits': 'filtro-auditoria', 'triage': 'filtro-auditoria', 'playbooks': 'filtro-auditoria', 'control': 'filtro-auditoria',
    'daily alert $': 'alerta-diario', '🛰 make it a rule': 'pb-regra', '🛰 plant': 'ordem-plantar', '💾 commit it here': 'ordem-commit',
    '⬆ send to the remote': 'ordem-push', '🗑 retire': 'ordem-aposentar', '💾 save': 'salvar', 'save as new': 'salvar',
    '🗑 delete': 'apagar', '⟲ history': 'historico', 'restore': 'restaurar', 'close': 'fechar', '✕': 'fechar',
    '📋': 'copiar', '📋 copy': 'copiar', '📋 copy path': 'copiar', '📋 copy this': 'copiar', '📋 copy tiered playbook': 'copiar',
  };

  // d: { tag, id, classes: [], pai, texto, dataView, dataK, dataA, dataAct, dataProj }
  function chavePara(d) {
    if (!d) return null;
    const classes = d.classes || [];
    const tem = c => classes.includes(c);
    const texto = (d.texto || '').trim().toLowerCase();
    let k = null;
    if (d.id) {
      if (POR_ID[d.id]) k = POR_ID[d.id];
      else if (d.id.startsWith('navitem-')) k = 'visao-' + d.id.slice(8);
      else if (d.id.startsWith('navBtn-')) k = 'menu-' + d.id.slice(7);
    }
    if (!k && tem('navitem') && d.dataView) k = 'visao-' + d.dataView;
    if (!k && tem('status')) { const e = ESTADOS.find(tem); if (e) k = 'estado-' + e; }
    if (!k && d.pai === '#kindSeg') k = 'filtro-tipo-' + (d.dataK || texto);
    if (!k && d.pai === '#archSeg') k = 'filtro-arq-' + (d.dataA || texto);
    if (!k && d.pai === '#triageSeg') k = 'filtro-triagem';
    if (!k && d.pai === '#ordersSeg') k = 'ordens-visao';
    if (!k && d.pai === '#kindToggles' && ROTULO_EVENTO[texto]) k = 'evento-' + ROTULO_EVENTO[texto];
    if (!k && d.pai === 'card-pop') k = d.dataAct ? 'card-' + d.dataAct : (d.dataProj !== undefined && d.dataProj !== null ? 'card-proj' : null);
    if (!k && tem('lcard')) { const c = classes.find(x => x.startsWith('k-')); if (c) k = 'evento-' + c.slice(2); }
    if (!k && tem('card') && d.pai === '#cards') k = tem('orchestrator') ? 'agente-orquestrador' : 'agente-subagent';
    if (!k) { const par = POR_CLASSE.find(([c]) => tem(c)); if (par) k = par[1]; }
    if (!k && (d.tag === 'button' || d.tag === 'label') && POR_TEXTO[texto]) k = POR_TEXTO[texto];
    return k && AJUDA[k] ? k : null;
  }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { AJUDA, chavePara }; return; }
  if (typeof document === 'undefined') return;

  // ---------------------------------------------------------------- navegador
  // Os selos ficam numa camada própria, por cima da página. Nada é inserido
  // dentro dos botões e cartões do painel, que são redesenhados o tempo todo.
  const ALVOS = 'button, select, input[type=range], #bell, .live-pill, .fcard, #cards > .card, .status, .lcard, .mcard, .fp-tile, .ring-card, .utile, .pchip';
  const GRANDES = ['fcard', 'card', 'mcard', 'fp-tile', 'ring-card', 'utile', 'lcard'];
  const CHAVE_LS = 'amc-ajuda-ligada';

  const descrever = el => {
    const p = el.parentElement;
    const classes = typeof el.className === 'string' ? el.className.split(/\s+/).filter(Boolean) : [];
    return {
      tag: el.tagName.toLowerCase(), id: el.id || '', classes,
      pai: p ? (p.id ? '#' + p.id : (typeof p.className === 'string' ? p.className.split(/\s+/)[0] : '')) : '',
      texto: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
      dataView: el.dataset.view, dataK: el.dataset.k, dataA: el.dataset.a, dataAct: el.dataset.act, dataProj: el.dataset.proj,
    };
  };

  const camada = document.createElement('div');
  camada.id = 'ajudaCamada';
  const balao = document.createElement('div');
  balao.id = 'ajudaBalao';
  balao.setAttribute('role', 'dialog');
  balao.hidden = true;
  document.body.append(camada, balao);

  const chave = document.createElement('button');
  chave.id = 'ajudaChave';
  chave.type = 'button';
  document.querySelector('header')?.insertBefore(chave, document.getElementById('bell'));

  let ligada = localStorage.getItem(CHAVE_LS) !== '0';
  const selos = [];
  let agendado = false;

  function visivelNoPonto(el, x, y) {
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
    const pilha = document.elementsFromPoint(x, y);
    const topo = pilha.find(n => !camada.contains(n) && !balao.contains(n));
    return !!topo && (topo === el || el.contains(topo) || (el.tagName === 'SELECT' && topo.contains(el)));
  }

  function desenhar() {
    agendado = false;
    chave.textContent = ligada ? '? Ajuda' : '? Ajuda (desligada)';
    chave.classList.toggle('on', ligada);
    let n = 0;
    const semAjuda = [];
    for (const el of document.querySelectorAll(ALVOS)) {
      if (camada.contains(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 6 || r.height < 6) continue;
      const d = descrever(el);
      const k = chavePara(d);
      if (!k) { if (r.bottom > 0 && r.top < innerHeight) semAjuda.push(d); continue; }
      if (!ligada && k !== 'ajuda-chave') continue;
      const grande = GRANDES.some(c => d.classes.includes(c));
      const sx = grande ? r.right - 19 : r.right - 7;
      const sy = grande ? r.bottom - 19 : r.top - 6;
      const px = Math.min(r.right - 3, Math.max(r.left + 3, r.left + r.width / 2));
      if (!visivelNoPonto(el, grande ? r.right - 12 : px, grande ? r.bottom - 12 : Math.min(r.bottom - 3, r.top + r.height / 2))) continue;
      let s = selos[n];
      if (!s) { s = document.createElement('button'); s.type = 'button'; s.className = 'ajuda-selo'; camada.appendChild(s); selos.push(s); }
      const a = AJUDA[k];
      s.hidden = false;
      s.dataset.k = k;
      s.textContent = a.aviso ? '!' : '?';
      s.classList.toggle('aviso', a.aviso);
      s.setAttribute('aria-label', 'Explicar: ' + a.titulo);
      s.style.transform = `translate(${Math.round(Math.max(1, Math.min(innerWidth - 15, sx)))}px, ${Math.round(Math.max(1, sy))}px)`;
      n++;
    }
    for (let i = n; i < selos.length; i++) selos[i].hidden = true;
    api._semAjuda = semAjuda;
    api._selos = n;
  }
  function agendar() { if (!agendado) { agendado = true; requestAnimationFrame(desenhar); } }

  function abrir(selo) {
    const a = AJUDA[selo.dataset.k];
    if (!a) return;
    balao.textContent = '';
    const h = document.createElement('b'); h.textContent = a.titulo;
    const p = document.createElement('p'); p.textContent = a.texto;
    balao.append(h, p);
    if (a.aviso) { const w = document.createElement('p'); w.className = 'ajuda-aviso'; w.textContent = '⚠ Este botão ou tela pode alterar arquivos ou enviar algo para fora do computador.'; balao.append(w); }
    balao.hidden = false;
    const r = selo.getBoundingClientRect();
    const larg = balao.offsetWidth, alt = balao.offsetHeight;
    balao.style.left = Math.max(8, Math.min(innerWidth - larg - 8, r.left - larg / 2)) + 'px';
    balao.style.top = (r.bottom + alt + 12 > innerHeight ? Math.max(8, r.top - alt - 8) : r.bottom + 8) + 'px';
  }
  function fechar() { balao.hidden = true; }

  document.addEventListener('click', e => {
    const selo = e.target.closest && e.target.closest('.ajuda-selo');
    if (selo) { e.preventDefault(); e.stopPropagation(); abrir(selo); return; }
    if (e.target === chave) { e.stopPropagation(); ligada = !ligada; localStorage.setItem(CHAVE_LS, ligada ? '1' : '0'); fechar(); agendar(); return; }
    if (!balao.contains(e.target)) fechar();
  }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') fechar(); }, true);
  document.addEventListener('scroll', agendar, { capture: true, passive: true });
  window.addEventListener('resize', agendar);
  new MutationObserver(muts => { if (muts.some(m => !camada.contains(m.target) && !balao.contains(m.target))) agendar(); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
  setInterval(agendar, 500);

  const api = { AJUDA, chavePara, _semAjuda: [], _selos: 0, redesenhar: desenhar };
  window.__ajuda = api;
  agendar();
})();
