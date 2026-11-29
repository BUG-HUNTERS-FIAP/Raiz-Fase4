// =====================================================================
// Raiz · protótipo das telas (FIAP · PBL Fase 4)
// Tudo aqui usa o que vimos nas aulas: variáveis, objetos, arrays,
// funções, if/else, for, objeto Date e acesso a elementos (DOM).
// Os dados ficam em arrays na memória: ao recarregar a página, o
// protótipo volta ao começo (não há banco de dados nesta fase).
// =====================================================================

// ---------- 1. Dados do protótipo ----------

// Produtos que o produtor pode aplicar e quantos dias de carência cada um tem.
// Carência = dias que precisa esperar depois da aplicação para poder colher.
const produtos = [
  { nome: 'Calda bordalesa', carencia: 3 },
  { nome: 'Adubo orgânico', carencia: 0 },
  { nome: 'Óleo de neem', carencia: 0 },
  { nome: 'Calcário', carencia: 0 }
]

const talhoes = [
  { id: 1, nome: 'Talhão 1', cultura: 'Tomate', area: '0,5 hectare' },
  { id: 2, nome: 'Talhão 2', cultura: 'Alface', area: '0,3 hectare' },
  // Fase 4: mais talhões para a pesquisa e o filtro fazerem sentido
  { id: 3, nome: 'Talhão 3', cultura: 'Pepino', area: '0,4 hectare' },
  { id: 4, nome: 'Talhão 4', cultura: 'Cenoura', area: '0,6 hectare' },
  { id: 5, nome: 'Talhão 5', cultura: 'Couve', area: '0,2 hectare' },
  { id: 6, nome: 'Talhão 6', cultura: 'Morango', area: '0,3 hectare' }
]

// Registros iniciais com datas contadas a partir de hoje,
// para o exemplo de carência funcionar em qualquer dia que abrir a página.
const registros = [
  { talhao: 1, produto: 'Calda bordalesa', quantidade: 5, unidade: 'litros', carencia: 3, data: diasAtras(1), receituario: 'Rec. 2026-118' },
  { talhao: 1, produto: 'Adubo orgânico', quantidade: 40, unidade: 'kg', carencia: 0, data: diasAtras(12), receituario: '' },
  { talhao: 2, produto: 'Adubo orgânico', quantidade: 30, unidade: 'kg', carencia: 0, data: diasAtras(12), receituario: '' },
  { talhao: 3, produto: 'Calda bordalesa', quantidade: 4, unidade: 'litros', carencia: 3, data: diasAtras(2), receituario: 'Rec. 2026-121' },
  { talhao: 4, produto: 'Calcário', quantidade: 60, unidade: 'kg', carencia: 0, data: diasAtras(20), receituario: '' },
  { talhao: 5, produto: 'Calda bordalesa', quantidade: 2, unidade: 'litros', carencia: 3, data: diasAtras(0), receituario: 'Rec. 2026-124' },
  { talhao: 6, produto: 'Óleo de neem', quantidade: 2, unidade: 'litros', carencia: 0, data: diasAtras(5), receituario: '' }
]

const lotes = []
lotes.push({ codigo: gerarCodigo(diasAtras(2), 1), talhao: 2, caixas: 120, data: diasAtras(2) })

// ---------- 2. Funções de data (objeto Date) ----------

// Data de hoje sem as horas, para comparar só o dia.
function hoje() {
  const agora = new Date()
  return new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())
}

function somarDias(data, dias) {
  const nova = new Date(data.getFullYear(), data.getMonth(), data.getDate())
  nova.setDate(nova.getDate() + dias)
  return nova
}

function diasAtras(dias) {
  return somarDias(hoje(), -dias)
}

// Coloca zero à esquerda: 5 vira "05".
function doisDigitos(numero) {
  if (numero < 10) {
    return '0' + numero
  }
  return '' + numero
}

// Quantidade no formato brasileiro: 12.5 vira "12,5 kg" (replace do objeto String).
function formatarQuantidade(registro) {
  return String(registro.quantidade).replace('.', ',') + ' ' + registro.unidade
}

// Data no formato brasileiro: 22/09/2026
function formatarData(data) {
  return `${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}/${data.getFullYear()}`
}

// Data no formato que o <input type="date"> usa: 2026-09-22
function dataParaInput(data) {
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`
}

// Converte o valor do <input type="date"> ("2026-09-22") em Date.
function lerDataDoInput(valor) {
  const partes = valor.split('-')
  return new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]))
}

// Código do lote: ano-mêsdia-número do lote. Ex.: 2026-0922-01
function gerarCodigo(data, numero) {
  return `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}${doisDigitos(data.getDate())}-${doisDigitos(numero)}`
}

// ---------- 3. Regras do caderno de campo ----------

function buscarTalhao(id) {
  for (let i = 0; i < talhoes.length; i++) {
    if (talhoes[i].id === id) {
      return talhoes[i]
    }
  }
  return null
}

function buscarProduto(nome) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].nome === nome) {
      return produtos[i]
    }
  }
  return null
}

// Dia em que o talhão fica liberado: a maior data entre (aplicação + carência).
// Se nenhum produto com carência foi aplicado, devolve null.
function dataDeLiberacao(talhaoId) {
  let libera = null
  for (let i = 0; i < registros.length; i++) {
    const r = registros[i]
    if (r.talhao === talhaoId && r.carencia > 0) {
      const fim = somarDias(r.data, r.carencia)
      if (libera === null || fim > libera) {
        libera = fim
      }
    }
  }
  return libera
}

// Quantos dias faltam para poder colher (0 = já pode).
function diasParaColher(talhaoId) {
  const libera = dataDeLiberacao(talhaoId)
  if (libera === null) {
    return 0
  }
  const umDia = 1000 * 60 * 60 * 24
  const dias = Math.ceil((libera.getTime() - hoje().getTime()) / umDia)
  if (dias > 0) {
    return dias
  }
  return 0
}

// Registros do talhão, do mais novo para o mais antigo.
function registrosDoTalhao(talhaoId) {
  const lista = registros.filter((r) => r.talhao === talhaoId)
  lista.sort((a, b) => b.data - a.data)
  return lista
}

// ---------- 4. Ajudantes para criar elementos na tela ----------

// Cria um elemento com classes e texto. innerText garante que o que a pessoa
// digitou aparece como texto e nunca vira HTML.
function criar(tag, classes, texto) {
  const elemento = document.createElement(tag)
  if (classes) {
    elemento.className = classes
  }
  if (texto !== undefined) {
    elemento.innerText = texto
  }
  return elemento
}

// Selo verde (liberado) ou laranja (em carência) usado em várias telas.
function criarSeloCarencia(talhaoId) {
  const dias = diasParaColher(talhaoId)
  if (dias === 0) {
    return criar('span', 'inline-flex items-center gap-1 rounded-full bg-sucesso-fundo px-3 py-1 text-sm font-semibold text-sucesso', 'Liberado para colher')
  }
  let texto = `Pode colher em ${dias} dias`
  if (dias === 1) {
    texto = 'Pode colher amanhã'
  }
  return criar('span', 'inline-flex items-center gap-1 rounded-full bg-atencao-fundo px-3 py-1 text-sm font-semibold text-atencao', texto)
}

// ---------- 5. Navegação entre as 5 seções ----------

function mostrarSecao(nome, moverFoco) {
  // Guarda a seção no endereço (#talhoes): recarregar e o botão Voltar mantêm a tela.
  if (moverFoco && location.hash !== '#' + nome) {
    history.pushState(null, '', '#' + nome)
  }

  const secoes = document.querySelectorAll('.secao')
  for (let i = 0; i < secoes.length; i++) {
    secoes[i].classList.add('hidden')
  }
  const secao = document.getElementById('secao-' + nome)
  secao.classList.remove('hidden')

  // Destaca no menu o botão da seção aberta.
  const botoesMenu = document.querySelectorAll('.botao-menu')
  for (let i = 0; i < botoesMenu.length; i++) {
    if (botoesMenu[i].getAttribute('data-secao') === nome) {
      botoesMenu[i].classList.add('text-raiz', 'lg:bg-folha', 'dark:text-broto', 'dark:lg:bg-noite-card')
      botoesMenu[i].setAttribute('aria-current', 'page')
    } else {
      botoesMenu[i].classList.remove('text-raiz', 'lg:bg-folha', 'dark:text-broto', 'dark:lg:bg-noite-card')
      botoesMenu[i].removeAttribute('aria-current')
    }
  }
  window.scrollTo(0, 0)

  // Leva o foco ao título da seção: quem usa teclado continua dali
  // e o leitor de tela anuncia a nova tela.
  if (moverFoco) {
    const titulo = document.getElementById(secao.getAttribute('aria-labelledby'))
    titulo.setAttribute('tabindex', '-1')
    titulo.focus({ preventScroll: true })
  }
}

// Todo elemento com data-secao (menu e atalhos) abre a seção indicada.
const linksDeSecao = document.querySelectorAll('[data-secao]')
for (let i = 0; i < linksDeSecao.length; i++) {
  linksDeSecao[i].addEventListener('click', () => {
    mostrarSecao(linksDeSecao[i].getAttribute('data-secao'), true)
  })
}

// Pitch vídeo: o player do YouTube só é baixado quando a pessoa clica para assistir.
const botaoVideo = document.getElementById('abrir-video')
botaoVideo.addEventListener('click', () => {
  const player = document.createElement('iframe')
  player.className = 'aspect-video w-full rounded-xl bg-noite'
  player.src = 'https://www.youtube.com/embed/' + botaoVideo.dataset.video + '?autoplay=1'
  player.title = 'Pitch vídeo do Raiz: navegação pelas telas'
  player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
  player.referrerPolicy = 'strict-origin-when-cross-origin'
  player.allowFullscreen = true
  botaoVideo.replaceWith(player)
  player.focus()
})

// ---------- 6. Tela Início ----------

function atualizarInicio() {
  document.getElementById('total-registros').innerText = registros.length
  document.getElementById('total-lotes').innerText = lotes.length

  let emCarencia = 0
  for (let i = 0; i < talhoes.length; i++) {
    if (diasParaColher(talhoes[i].id) > 0) {
      emCarencia++
    }
  }
  document.getElementById('total-carencia').innerText = emCarencia

  // Cartões dos talhões
  const areaTalhoes = document.getElementById('inicio-talhoes')
  areaTalhoes.innerHTML = ''
  for (let i = 0; i < talhoes.length; i++) {
    const t = talhoes[i]
    const cartao = criar('button', 'flex flex-col items-start gap-2 rounded-2xl border border-borda bg-white p-4 text-left duration-300 hover:border-raiz dark:border-noite-borda dark:bg-noite-card')
    cartao.type = 'button'
    cartao.append(criar('strong', 'text-lg', `${t.nome} · ${t.cultura}`))
    cartao.append(criarSeloCarencia(t.id))
    // Abre a tela Talhões já filtrada no talhão clicado
    cartao.addEventListener('click', () => abrirTalhao(t))
    areaTalhoes.append(cartao)
  }

  // Últimos 3 registros (o array é copiado com slice para não mudar a ordem original)
  const lista = document.getElementById('inicio-ultimos')
  lista.innerHTML = ''
  const ordenados = registros.slice().sort((a, b) => b.data - a.data)
  for (let i = 0; i < ordenados.length && i < 3; i++) {
    const r = ordenados[i]
    const item = criar('li', 'flex items-center justify-between gap-3 py-3')
    const texto = criar('span')
    texto.append(criar('strong', 'block', r.produto))
    texto.append(criar('span', 'text-sm text-texto-2 dark:text-slate-300', `${buscarTalhao(r.talhao).nome} · ${formatarQuantidade(r)}`))
    item.append(texto)
    item.append(criar('span', 'text-sm text-texto-2 dark:text-slate-300', formatarData(r.data)))
    lista.append(item)
  }
}

// ---------- 7. Tela Registrar aplicação ----------

const formRegistro = document.getElementById('form-registro')
const campoProduto = document.getElementById('produto')
const campoTalhao = document.getElementById('talhao')
const campoData = document.getElementById('data-aplicacao')
const mensagemRegistro = document.getElementById('registro-mensagem')

// Preenche as listas de produtos e talhões a partir dos arrays.
for (let i = 0; i < produtos.length; i++) {
  const opcao = criar('option', '', produtos[i].nome)
  opcao.value = produtos[i].nome
  campoProduto.append(opcao)
}
for (let i = 0; i < talhoes.length; i++) {
  const opcao = criar('option', '', `${talhoes[i].nome} · ${talhoes[i].cultura}`)
  opcao.value = talhoes[i].id
  campoTalhao.append(opcao)
}

// A data começa em hoje e não aceita datas no futuro (atributo max do HTML5).
campoData.value = dataParaInput(hoje())
campoData.max = dataParaInput(hoje())

// Registro por voz (simulado): preenche o formulário com a frase de exemplo.
document.getElementById('btn-voz').addEventListener('click', () => {
  campoProduto.value = 'Calda bordalesa'
  document.getElementById('quantidade').value = 5
  document.getElementById('unidade').value = 'litros'
  campoTalhao.value = 1
  campoData.value = dataParaInput(hoje())
  document.getElementById('receituario').value = 'Rec. 2026-118'
  document.getElementById('voz-status').innerText = 'Entendi: calda bordalesa, 5 litros, talhão 1, hoje. Confira o formulário e toque em Salvar registro.'
})

formRegistro.addEventListener('submit', (evento) => {
  // O navegador só chega aqui se os campos passaram na validação do HTML5.
  evento.preventDefault()

  const produto = buscarProduto(campoProduto.value)
  const talhao = buscarTalhao(Number(campoTalhao.value))
  const novo = {
    talhao: talhao.id,
    produto: produto.nome,
    quantidade: Number(document.getElementById('quantidade').value),
    unidade: document.getElementById('unidade').value,
    carencia: produto.carencia,
    data: lerDataDoInput(campoData.value),
    receituario: document.getElementById('receituario').value.trim()
  }
  registros.push(novo)

  let texto = `Registro salvo: ${novo.produto} no ${talhao.nome}.`
  if (novo.carencia > 0) {
    texto += ` Carência de ${novo.carencia} dias: pode colher a partir de ${formatarData(somarDias(novo.data, novo.carencia))}.`
  } else {
    texto += ' Produto sem carência.'
  }
  mensagemRegistro.innerText = texto
  mensagemRegistro.classList.remove('hidden')

  formRegistro.reset()
  campoData.value = dataParaInput(hoje())
  document.getElementById('voz-status').innerText = 'Exemplo: "Apliquei cinco litros de calda bordalesa no talhão um, hoje."'
  atualizarTudo()
})

// ---------- 8. Tela Talhões e lotes ----------

// Pesquisa e filtro dos talhões (Fase 4)
const campoBusca = document.getElementById('busca-talhao')
const campoOrdem = document.getElementById('ordem-talhoes')
const botoesSituacao = document.querySelectorAll('.botao-situacao')

// Classes do botão de situação escolhido e do botão normal
const classesAtivo = ['border-raiz', 'bg-raiz', 'text-white', 'dark:border-broto', 'dark:bg-broto', 'dark:text-noite']
const classesInativo = ['border-borda', 'bg-white', 'dark:border-noite-borda', 'dark:bg-noite']

// A situação escolhida fica guardada aqui: 'todos', 'liberado' ou 'carencia'.
let situacaoEscolhida = 'todos'

// Tira os acentos e deixa tudo minúsculo, assim "talhao" acha "Talhão"
// e "TOMATE" acha "Tomate". Quem está no campo nem sempre digita acento.
// Troca letra por letra, então o texto continua com o mesmo tamanho
// (isso é usado no destaque da busca, mais abaixo).
function semAcento(texto) {
  const comAcento = 'áàâãéêíóôõúç'
  const trocaPor = 'aaaaeeiooouc'
  let resultado = ''
  const minusculo = texto.toLowerCase()
  for (let i = 0; i < minusculo.length; i++) {
    const letra = minusculo[i]
    const posicao = comAcento.indexOf(letra)
    if (posicao >= 0) {
      resultado += trocaPor[posicao]
    } else {
      resultado += letra
    }
  }
  return resultado
}

// O que a pessoa digitou, já sem acento e minúsculo.
function textoBuscado() {
  return semAcento(campoBusca.value.trim())
}

// '0,5 hectare' vira o número 0.5, para dar para ordenar pela área.
function areaEmNumero(talhao) {
  return Number(talhao.area.split(' ')[0].replace(',', '.'))
}

// Aplicação que está segurando a colheita: a de carência que termina por último.
// Usada para saber quantos dias de carência já passaram (barra de progresso).
function aplicacaoQueSegura(talhaoId) {
  let escolhida = null
  for (let i = 0; i < registros.length; i++) {
    const r = registros[i]
    if (r.talhao === talhaoId && r.carencia > 0) {
      if (escolhida === null || somarDias(r.data, r.carencia) > somarDias(escolhida.data, escolhida.carencia)) {
        escolhida = r
      }
    }
  }
  return escolhida
}

// O talhão passa na busca se o nome ou a cultura tiver o que foi digitado.
function passaNaBusca(talhao, busca) {
  return semAcento(`${talhao.nome} ${talhao.cultura}`).includes(busca)
}

function passaNaSituacao(talhao, situacao) {
  const dias = diasParaColher(talhao.id)
  if (situacao === 'liberado') {
    return dias === 0
  }
  if (situacao === 'carencia') {
    return dias > 0
  }
  return true
}

// Devolve os talhões que passam na busca e na situação, já na ordem escolhida.
function talhoesFiltrados() {
  const busca = textoBuscado()
  const resultado = talhoes.filter((t) => passaNaBusca(t, busca) && passaNaSituacao(t, situacaoEscolhida))

  // filter já devolve um array novo, então o sort não mexe no array talhoes
  // (o select da colheita e a tela Início continuam na ordem original).
  const ordem = campoOrdem.value
  resultado.sort((a, b) => {
    if (ordem === 'carencia' && diasParaColher(a.id) !== diasParaColher(b.id)) {
      return diasParaColher(a.id) - diasParaColher(b.id)
    }
    if (ordem === 'area' && areaEmNumero(a) !== areaEmNumero(b)) {
      return areaEmNumero(b) - areaEmNumero(a)
    }
    if (ordem === 'cultura' && a.cultura !== b.cultura) {
      return a.cultura.localeCompare(b.cultura, 'pt-BR')
    }
    // Empate ou ordem padrão: pelo número do talhão
    return a.id - b.id
  })
  return resultado
}

// Título do cartão com a parte buscada marcada em amarelo (<mark>).
// Monta com append de texto, nunca com innerHTML, para o que foi digitado não virar HTML.
function criarTituloComDestaque(texto, busca) {
  const titulo = criar('h3', 'text-2xl font-extrabold')
  const posicao = semAcento(texto).indexOf(busca)
  if (busca === '' || posicao < 0) {
    titulo.innerText = texto
    return titulo
  }
  const marcado = criar('mark', 'rounded bg-atencao-fundo px-0.5 text-texto', texto.slice(posicao, posicao + busca.length))
  titulo.append(texto.slice(0, posicao), marcado, texto.slice(posicao + busca.length))
  return titulo
}

// Barra que mostra quantos dias de carência já passaram (ex: 1 de 3 dias).
function criarProgressoCarencia(talhaoId) {
  const aplicacao = aplicacaoQueSegura(talhaoId)
  const total = aplicacao.carencia
  const passados = total - diasParaColher(talhaoId)
  const libera = dataDeLiberacao(talhaoId)

  const bloco = criar('div', 'mt-4')
  bloco.append(criar('p', 'mb-1 text-sm font-semibold text-atencao dark:text-amber-300', `Carência: ${passados} de ${total} dias · libera em ${formatarData(libera)}`))
  const barra = criar('div', 'h-2 w-full overflow-hidden rounded-full bg-atencao-fundo')
  // role="progressbar" faz o leitor de tela ler a barra como progresso
  barra.setAttribute('role', 'progressbar')
  barra.setAttribute('aria-label', 'Dias de carência que já passaram')
  barra.setAttribute('aria-valuemin', 0)
  barra.setAttribute('aria-valuemax', total)
  barra.setAttribute('aria-valuenow', passados)
  const preenchido = criar('div', 'h-full rounded-full bg-atencao')
  preenchido.style.width = `${Math.round((passados / total) * 100)}%`
  barra.append(preenchido)
  bloco.append(barra)
  return bloco
}

// Do cartão liberado, já escolhe o talhão no formulário de colheita e leva até ele.
function irParaColheita(talhaoId) {
  const formulario = document.getElementById('form-colheita')
  document.getElementById('colheita-talhao').value = talhaoId
  formulario.scrollIntoView({ behavior: 'smooth', block: 'center' })
  document.getElementById('caixas').focus({ preventScroll: true })
  // Borda verde por 2 segundos para a pessoa ver onde o talhão foi escolhido
  formulario.classList.add('ring-4', 'ring-broto')
  setTimeout(() => formulario.classList.remove('ring-4', 'ring-broto'), 2000)
}

// Faixa do topo: qual talhão libera primeiro (considera todos, não só os filtrados).
function mostrarProximaLiberacao() {
  const faixa = document.getElementById('talhoes-proxima')
  const emCarencia = talhoes.filter((t) => diasParaColher(t.id) > 0)
  if (emCarencia.length === 0) {
    faixa.innerText = 'Todos os talhões estão liberados para colher.'
    return
  }
  // O que libera mais cedo fica na frente
  emCarencia.sort((a, b) => diasParaColher(a.id) - diasParaColher(b.id))
  const proximo = emCarencia[0]
  const dias = diasParaColher(proximo.id)
  let quando = `em ${dias} dias`
  if (dias === 1) {
    quando = 'amanhã'
  }
  faixa.innerText = `Próxima liberação: ${proximo.nome} · ${proximo.cultura}, ${quando} (${formatarData(dataDeLiberacao(proximo.id))}).`
}

// Atualiza a cor dos botões de situação e o número de talhões em cada um.
// O número leva em conta o que está digitado na busca.
function atualizarBotoesSituacao() {
  const busca = textoBuscado()
  for (let i = 0; i < botoesSituacao.length; i++) {
    const botao = botoesSituacao[i]
    const situacao = botao.getAttribute('data-situacao')
    const quantos = talhoes.filter((t) => passaNaBusca(t, busca) && passaNaSituacao(t, situacao)).length
    botao.querySelector('.contagem-situacao').innerText = `(${quantos})`

    const ativo = situacao === situacaoEscolhida
    botao.setAttribute('aria-pressed', ativo)
    for (let j = 0; j < classesAtivo.length; j++) {
      botao.classList.toggle(classesAtivo[j], ativo)
    }
    for (let j = 0; j < classesInativo.length; j++) {
      botao.classList.toggle(classesInativo[j], !ativo)
    }
  }
}

// Monta os cartões só dos talhões que sobraram no filtro.
function mostrarCartoesDosTalhoes() {
  const visiveis = talhoesFiltrados()
  const busca = textoBuscado()
  const area = document.getElementById('lista-talhoes')
  area.innerHTML = ''
  for (let i = 0; i < visiveis.length; i++) {
    const t = visiveis[i]
    const cartao = criar('article', 'rounded-2xl border border-borda bg-white p-6 dark:border-noite-borda dark:bg-noite-card')
    cartao.append(criarTituloComDestaque(`${t.nome} · ${t.cultura}`, busca))
    cartao.append(criar('p', 'mb-3 text-texto-2 dark:text-slate-300', t.area))
    cartao.append(criarSeloCarencia(t.id))

    if (diasParaColher(t.id) > 0) {
      cartao.append(criarProgressoCarencia(t.id))
    } else {
      const botaoColher = criar('button', 'mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-raiz px-4 py-2 font-semibold text-raiz duration-300 hover:bg-raiz hover:text-white dark:border-broto dark:text-broto', `Colher o ${t.nome}`)
      botaoColher.type = 'button'
      botaoColher.addEventListener('click', () => irParaColheita(t.id))
      cartao.append(botaoColher)
    }

    cartao.append(criar('h4', 'mt-5 mb-2 font-bold', 'O que foi feito aqui'))
    const lista = criar('ul', 'flex flex-col gap-3 border-l-2 border-borda pl-4 dark:border-noite-borda')
    const doTalhao = registrosDoTalhao(t.id)
    for (let j = 0; j < doTalhao.length; j++) {
      const r = doTalhao[j]
      const item = criar('li')
      item.append(criar('span', 'block text-sm font-semibold text-texto-2 dark:text-slate-300', formatarData(r.data)))
      item.append(criar('strong', 'block', r.produto))
      let detalhe = formatarQuantidade(r)
      if (r.carencia > 0) {
        detalhe += ` · carência de ${r.carencia} dias`
      }
      item.append(criar('span', 'text-sm', detalhe))
      lista.append(item)
    }
    cartao.append(lista)
    area.append(cartao)
  }

  // Contador e aviso de lista vazia, para a pessoa saber que o filtro funcionou
  document.getElementById('talhoes-contador').innerText = `Mostrando ${visiveis.length} de ${talhoes.length} talhões`
  document.getElementById('talhoes-vazio').classList.toggle('hidden', visiveis.length > 0)

  // O botão Limpar só aparece quando tem algum filtro ligado
  const temFiltro = textoBuscado() !== '' || situacaoEscolhida !== 'todos' || campoOrdem.value !== 'numero'
  document.getElementById('btn-limpar-filtros').classList.toggle('hidden', !temFiltro)

  atualizarBotoesSituacao()
  mostrarProximaLiberacao()
}

// A lista muda enquanto a pessoa digita (input) ou troca a ordem (change).
campoBusca.addEventListener('input', mostrarCartoesDosTalhoes)
campoOrdem.addEventListener('change', mostrarCartoesDosTalhoes)

for (let i = 0; i < botoesSituacao.length; i++) {
  botoesSituacao[i].addEventListener('click', () => {
    situacaoEscolhida = botoesSituacao[i].getAttribute('data-situacao')
    mostrarCartoesDosTalhoes()
  })
}

// Sugestões da busca: o nome e a cultura de cada talhão.
const sugestoes = document.getElementById('sugestoes-talhao')
for (let i = 0; i < talhoes.length; i++) {
  const opcaoNome = criar('option')
  opcaoNome.value = talhoes[i].nome
  sugestoes.append(opcaoNome)
  const opcaoCultura = criar('option')
  opcaoCultura.value = talhoes[i].cultura
  sugestoes.append(opcaoCultura)
}

// Volta a busca, a situação e a ordem para o padrão.
function limparFiltros() {
  campoBusca.value = ''
  situacaoEscolhida = 'todos'
  campoOrdem.value = 'numero'
  mostrarCartoesDosTalhoes()
}

// Os dois botões de limpar (o do topo e o da lista vazia) fazem a mesma coisa.
// Depois o foco volta para a busca, assim dá para pesquisar de novo sem procurar o campo.
function limparEVoltarParaBusca() {
  limparFiltros()
  campoBusca.focus()
}
document.getElementById('btn-limpar-filtros').addEventListener('click', limparEVoltarParaBusca)
document.getElementById('btn-limpar-vazio').addEventListener('click', limparEVoltarParaBusca)

// Usado pelos cartões da tela Início: abre a tela Talhões mostrando só o talhão clicado.
function abrirTalhao(talhao) {
  limparFiltros()
  campoBusca.value = talhao.nome
  mostrarCartoesDosTalhoes()
  mostrarSecao('talhoes', true)
}

function atualizarTalhoes() {
  mostrarCartoesDosTalhoes()

  // Lista de talhões da colheita: talhão em carência aparece bloqueado.
  const campoColheita = document.getElementById('colheita-talhao')
  const selecionado = campoColheita.value
  campoColheita.innerHTML = ''
  for (let i = 0; i < talhoes.length; i++) {
    const t = talhoes[i]
    const opcao = criar('option', '', `${t.nome} · ${t.cultura}`)
    opcao.value = t.id
    if (diasParaColher(t.id) > 0) {
      opcao.innerText += ' (em carência)'
      opcao.disabled = true
    }
    campoColheita.append(opcao)
  }
  // Mantém a escolha anterior se ela ainda puder ser colhida; senão, o primeiro liberado.
  campoColheita.value = selecionado
  const opcaoAtual = campoColheita.options[campoColheita.selectedIndex]
  if (opcaoAtual === undefined || opcaoAtual.disabled) {
    for (let i = 0; i < campoColheita.options.length; i++) {
      if (!campoColheita.options[i].disabled) {
        campoColheita.value = campoColheita.options[i].value
        break
      }
    }
  }

  // Relatório: todos os registros, do mais novo para o mais antigo.
  const tabela = document.getElementById('tabela-registros')
  tabela.innerHTML = ''
  const ordenados = registros.slice().sort((a, b) => b.data - a.data)
  for (let i = 0; i < ordenados.length; i++) {
    const r = ordenados[i]
    const linha = criar('tr')
    linha.append(criar('td', 'py-2 pr-3', formatarData(r.data)))
    linha.append(criar('td', 'py-2 pr-3', buscarTalhao(r.talhao).nome))
    linha.append(criar('td', 'py-2 pr-3', r.produto))
    linha.append(criar('td', 'py-2 pr-3', `${formatarQuantidade(r)}`))
    linha.append(criar('td', 'py-2', r.receituario || 'Não exige'))
    tabela.append(linha)
  }
}

const formColheita = document.getElementById('form-colheita')
const campoDataColheita = document.getElementById('data-colheita')
campoDataColheita.value = dataParaInput(hoje())
campoDataColheita.max = dataParaInput(hoje())
let ultimoLote = null
const avisoColheita = document.getElementById('colheita-aviso')
// Trocar de talhão esconde o aviso de carência do talhão anterior.
document.getElementById('colheita-talhao').addEventListener('change', () => {
  avisoColheita.classList.add('hidden')
})

formColheita.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const talhao = buscarTalhao(Number(document.getElementById('colheita-talhao').value))

  // Segurança alimentar: não deixa gerar lote de talhão em carência.
  const dias = diasParaColher(talhao.id)
  if (dias > 0) {
    avisoColheita.innerText = `O ${talhao.nome} está em carência. Pode colher em ${dias} dias.`
    avisoColheita.classList.remove('hidden')
    return
  }
  avisoColheita.classList.add('hidden')

  const data = lerDataDoInput(campoDataColheita.value)
  const caixas = Number(document.getElementById('caixas').value)
  const lote = { codigo: gerarCodigo(data, lotes.length + 1), talhao: talhao.id, caixas: caixas, data: data }
  lotes.push(lote)
  ultimoLote = lote

  document.getElementById('etiqueta-codigo').innerText = 'LOTE ' + lote.codigo
  document.getElementById('etiqueta-descricao').innerText = `${talhao.cultura} · ${caixas} caixas · ${formatarData(data)}`
  document.getElementById('etiqueta-vazia').classList.add('hidden')
  document.getElementById('etiqueta').classList.remove('hidden')
  atualizarTudo()
})

// Da etiqueta, vai direto para a procedência do lote que acabou de ser criado.
document.getElementById('btn-ver-procedencia').addEventListener('click', () => {
  document.getElementById('select-lote').value = ultimoLote.codigo
  mostrarProcedencia()
  mostrarSecao('procedencia', true)
})

// ---------- 9. Tela Procedência ----------

const selectLote = document.getElementById('select-lote')

function atualizarListaDeLotes() {
  const selecionado = selectLote.value
  selectLote.innerHTML = ''
  for (let i = lotes.length - 1; i >= 0; i--) {
    const l = lotes[i]
    const opcao = criar('option', '', `Lote ${l.codigo} · ${buscarTalhao(l.talhao).cultura}`)
    opcao.value = l.codigo
    selectLote.append(opcao)
  }
  if (selecionado !== '') {
    selectLote.value = selecionado
  }
}

function mostrarProcedencia() {
  let lote = null
  for (let i = 0; i < lotes.length; i++) {
    if (lotes[i].codigo === selectLote.value) {
      lote = lotes[i]
    }
  }
  if (lote === null) {
    return
  }
  const talhao = buscarTalhao(lote.talhao)
  document.getElementById('proc-titulo').innerText = `${talhao.cultura} do Sítio Boa Esperança`
  document.getElementById('proc-subtitulo').innerText = `Colhido em ${formatarData(lote.data)} · Lote ${lote.codigo}`
  document.getElementById('proc-talhao').innerText = `${talhao.nome} · ${lote.caixas} caixas`
  document.getElementById('proc-codigo').innerText = 'LOTE ' + lote.codigo

  // Mostra só o que foi aplicado até o dia da colheita.
  const lista = document.getElementById('proc-historico')
  lista.innerHTML = ''
  const doTalhao = registrosDoTalhao(talhao.id)
  let teveCarencia = false
  for (let i = 0; i < doTalhao.length; i++) {
    const r = doTalhao[i]
    if (r.data <= lote.data) {
      const item = criar('li', 'border-l-4 border-raiz pl-4')
      item.append(criar('span', 'block text-sm font-semibold text-texto-2 dark:text-slate-300', formatarData(r.data)))
      item.append(criar('strong', 'block', r.produto))
      item.append(criar('span', 'text-sm', `${formatarQuantidade(r)}`))
      lista.append(item)
      if (r.carencia > 0) {
        teveCarencia = true
      }
    }
  }

  let selo = 'Nenhum produto com carência aplicado'
  if (teveCarencia) {
    selo = 'Carência respeitada: colhido depois do prazo'
  }
  document.getElementById('proc-selo').innerText = selo
}

selectLote.addEventListener('change', mostrarProcedencia)

// ---------- 10. Tela Fale Conosco (Fase 4) ----------
// Validação completa via JavaScript: nome completo, e-mail, mensagem com contador.
// Nenhum dado é transmitido — protótipo acadêmico.

const formContato = document.getElementById('form-contato')
const campoTelefone = document.getElementById('telefone')

// Aceita entrada com ou sem pontuação e mantém a apresentação no padrão brasileiro.
function formatarTelefoneContato(digitos) {
  const ddd = digitos.slice(0, 2)
  const numero = digitos.slice(2, 11)
  if (digitos.length <= 2) return ddd ? `(${ddd}` : ''
  if (numero.length <= 4) return `(${ddd}) ${numero}`
  const tamanhoPrefixo = numero.length > 8 ? 5 : 4
  return `(${ddd}) ${numero.slice(0, tamanhoPrefixo)}-${numero.slice(tamanhoPrefixo)}`
}

function validarTelefoneContato(valor) {
  const digitos = valor.replace(/\D/g, '')
  if (!digitos) return '' // celular é opcional
  if (!/^\d{10,11}$/.test(digitos)) {
    return 'Informe um celular com DDD e 10 ou 11 dígitos.'
  }
  return ''
}

campoTelefone.addEventListener('input', function() {
  const digitos = this.value.replace(/\D/g, '').slice(0, 11)
  this.value = formatarTelefoneContato(digitos)
  definirErroContato('telefone', 'telefone-erro', validarTelefoneContato(this.value))
})

campoTelefone.addEventListener('blur', function() {
  definirErroContato('telefone', 'telefone-erro', validarTelefoneContato(this.value))
})

// --- 10a. Funções auxiliares de validação ---

// --- 10a. Funções auxiliares de validação ---

// Exibe ou oculta a mensagem de erro de um campo.
// Também altera a borda do input/textarea/select para indicar erro ou sucesso.
function definirErroContato(campoId, erroId, mensagem) {
  const campo = document.getElementById(campoId)
  const erro = document.getElementById(erroId)
  if (mensagem) {
    erro.innerText = mensagem
    erro.classList.remove('hidden')
    campo.style.borderColor = 'var(--color-erro)'
    campo.setAttribute('aria-invalid', 'true')
  } else {
    erro.innerText = ''
    erro.classList.add('hidden')
    campo.style.borderColor = ''
    campo.setAttribute('aria-invalid', 'false')
  }
}

// Validação do nome completo:
// - Não pode estar vazio ou só com espaços.
// - Deve ter pelo menos dois segmentos separados por espaço.
// - Cada segmento deve ter pelo menos 2 letras (aceita acentos, cedilha e hifens).
// - Ignora espaços excedentes entre e ao redor das palavras.
function validarNomeContato(valor) {
  const aparado = valor.trim().replace(/\s+/g, ' ')
  if (!aparado) {
    return 'Por favor, informe seu nome completo.'
  }
  const partes = aparado.split(' ').filter(function(p) { return p.length > 0 })
  if (partes.length < 2) {
    return 'Informe pelo menos um nome e um sobrenome.'
  }
  // Verifica se cada parte tem pelo menos 2 letras válidas (aceita letras latinas acentuadas e hifens).
  const reLetra = /^[A-Za-zÀ-ÖØ-öø-ÿ'-]{2,}$/
  for (let i = 0; i < partes.length; i++) {
    if (!reLetra.test(partes[i])) {
      if (partes[i].length < 2) {
        if (i === 0) {
          return 'O nome deve ter pelo menos 2 letras.'
        }
        return 'O sobrenome deve ter pelo menos 2 letras.'
      }
      return 'Use apenas letras, acentos e hifens no nome.'
    }
  }
  return '' // sem erro
}

// Validação de e-mail: campo obrigatório + formato básico.
function validarEmailContato(valor) {
  const aparado = valor.trim()
  if (!aparado) {
    return 'Por favor, informe seu e-mail.'
  }
  // Verificação de formato simples: algo@algo.algo
  const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!reEmail.test(aparado)) {
    return 'Informe um endereço de e-mail válido (ex.: nome@exemplo.com).'
  }
  return ''
}

// Validação da mensagem.
function validarMensagemContato(valor) {
  const aparado = valor.trim()
  if (!aparado) {
    return 'Por favor, escreva sua mensagem.'
  }
  if (aparado.length < 20) {
    return `A mensagem deve ter pelo menos 20 caracteres (atual: ${aparado.length}).`
  }
  if (valor.length > 500) {
    return 'A mensagem não pode ultrapassar 500 caracteres.'
  }
  return ''
}

// --- 10b. Contador de caracteres da mensagem ---

const campoMensagem = document.getElementById('mensagem')
const contagem = document.getElementById('mensagem-contagem')

campoMensagem.addEventListener('input', function() {
  const total = campoMensagem.value.length
  contagem.innerText = total
  // Aviso visual quando próximo ou no limite
  if (total >= 480) {
    contagem.style.color = 'var(--color-erro)'
    contagem.style.fontWeight = '700'
  } else if (total >= 400) {
    contagem.style.color = 'var(--color-atencao)'
    contagem.style.fontWeight = '600'
  } else {
    contagem.style.color = ''
    contagem.style.fontWeight = ''
  }
})

// --- 10c. Validação em tempo real (ao sair do campo) ---

document.getElementById('nome').addEventListener('blur', function() {
  definirErroContato('nome', 'nome-erro', validarNomeContato(this.value))
})

document.getElementById('email').addEventListener('blur', function() {
  definirErroContato('email', 'email-erro', validarEmailContato(this.value))
})

campoMensagem.addEventListener('blur', function() {
  definirErroContato('mensagem', 'mensagem-erro', validarMensagemContato(this.value))
})

// Limpa o erro do campo "perfil" quando o usuário faz uma escolha
document.getElementById('perfil').addEventListener('change', function() {
  if (this.value) {
    definirErroContato('perfil', 'perfil-erro', '')
  }
})

// Limpa o erro do assunto quando qualquer rádio é selecionado
const radiosAssunto = document.querySelectorAll('input[name="assunto"]')
for (let i = 0; i < radiosAssunto.length; i++) {
  radiosAssunto[i].addEventListener('change', function() {
    document.getElementById('assunto-erro').classList.add('hidden')
  })
}

// --- 10d. Botão Limpar: também redefine contadores e estilos ---

const btnLimpar = document.getElementById('btn-limpar-contato')
btnLimpar.addEventListener('click', function() {
  // Reseta todos os erros
  const idsErros = ['nome-erro', 'email-erro', 'telefone-erro', 'perfil-erro', 'assunto-erro', 'mensagem-erro', 'aceite-erro']
  const idsCampos = ['nome', 'email', 'telefone', 'perfil', 'mensagem', 'aceite']
  for (let i = 0; i < idsErros.length; i++) {
    const el = document.getElementById(idsErros[i])
    if (el) { el.innerText = ''; el.classList.add('hidden') }
  }
  for (let i = 0; i < idsCampos.length; i++) {
    const el = document.getElementById(idsCampos[i])
    if (el) { el.style.borderColor = ''; el.removeAttribute('aria-invalid') }
  }
  // Reseta o contador
  contagem.innerText = '0'
  contagem.style.color = ''
  contagem.style.fontWeight = ''
  // Oculta a mensagem de sucesso
  document.getElementById('contato-sucesso').classList.add('hidden')
})

// --- 10e. Envio do formulário: valida tudo antes de confirmar ---

formContato.addEventListener('submit', function(evento) {
  evento.preventDefault()

  // Oculta qualquer mensagem de sucesso anterior
  document.getElementById('contato-sucesso').classList.add('hidden')

  let temErro = false

  // Validar nome
  const erroNome = validarNomeContato(document.getElementById('nome').value)
  definirErroContato('nome', 'nome-erro', erroNome)
  if (erroNome) { temErro = true }

  // Validar e-mail
  const erroEmail = validarEmailContato(document.getElementById('email').value)
  definirErroContato('email', 'email-erro', erroEmail)
  if (erroEmail) { temErro = true }

  // Celular opcional; quando informado, deve conter DDD e 10 ou 11 dígitos.
  const erroTelefone = validarTelefoneContato(campoTelefone.value)
  definirErroContato('telefone', 'telefone-erro', erroTelefone)
  if (erroTelefone) { temErro = true }

  // Validar perfil
  const campoPerfil = document.getElementById('perfil')
  if (!campoPerfil.value) {
    definirErroContato('perfil', 'perfil-erro', 'Selecione uma opção para continuar.')
    temErro = true
  } else {
    definirErroContato('perfil', 'perfil-erro', '')
  }

  // Validar assunto (radio buttons)
  const assuntoSelecionado = document.querySelector('input[name="assunto"]:checked')
  const erroAssunto = document.getElementById('assunto-erro')
  if (!assuntoSelecionado) {
    erroAssunto.innerText = 'Selecione um assunto.'
    erroAssunto.classList.remove('hidden')
    temErro = true
  } else {
    erroAssunto.innerText = ''
    erroAssunto.classList.add('hidden')
  }

  // Validar mensagem
  const erroMsg = validarMensagemContato(campoMensagem.value)
  definirErroContato('mensagem', 'mensagem-erro', erroMsg)
  if (erroMsg) { temErro = true }

  // Validar aceite
  const campoAceite = document.getElementById('aceite')
  const erroAceite = document.getElementById('aceite-erro')
  if (!campoAceite.checked) {
    erroAceite.innerText = 'Você precisa concordar para enviar a mensagem.'
    erroAceite.classList.remove('hidden')
    campoAceite.style.outline = '2px solid var(--color-erro)'
    temErro = true
  } else {
    erroAceite.innerText = ''
    erroAceite.classList.add('hidden')
    campoAceite.style.outline = ''
  }

  // Se há erros, foca no primeiro campo inválido e interrompe
  if (temErro) {
    const primeiroErro = formContato.querySelector('[aria-invalid="true"]')
    if (primeiroErro) {
      primeiroErro.focus()
    }
    return
  }

  // Tudo válido: exibe confirmação demonstrativa
  const nomeCompleto = document.getElementById('nome').value.trim()
  const primeiroNome = nomeCompleto.split(' ')[0]
  const assunto = assuntoSelecionado.value

  const sucesso = document.getElementById('contato-sucesso')
  document.getElementById('contato-sucesso-texto').innerText =
    `Obrigado, ${primeiroNome}! Sua mensagem sobre "${assunto}" foi recebida com sucesso.`
  sucesso.classList.remove('hidden')

  // Rola até a mensagem de sucesso
  sucesso.scrollIntoView({ behavior: 'smooth', block: 'nearest' })

  // Reseta o formulário e o contador
  formContato.reset()
  contagem.innerText = '0'
  contagem.style.color = ''
  contagem.style.fontWeight = ''

  // Limpa todos os estilos de erro após reset
  const idsCampos = ['nome', 'email', 'telefone', 'perfil', 'mensagem']
  for (let i = 0; i < idsCampos.length; i++) {
    const el = document.getElementById(idsCampos[i])
    if (el) { el.style.borderColor = ''; el.removeAttribute('aria-invalid') }
  }
})

// ---------- 11. Modo escuro (igual ao exemplo da apostila) ----------

const htmlElement = document.querySelector('html')
const botaoTema = document.getElementById('btn-tema')
botaoTema.setAttribute('aria-pressed', String(htmlElement.classList.contains('dark')))
botaoTema.addEventListener('click', () => {
  const escuro = htmlElement.classList.toggle('dark')
  // aria-pressed diz ao leitor de tela se o modo escuro está ligado.
  botaoTema.setAttribute('aria-pressed', String(escuro))
  // Lembra a escolha para a próxima visita (try: alguns navegadores bloqueiam o localStorage).
  try {
    localStorage.setItem('raiz-tema', escuro ? 'escuro' : 'claro')
  } catch (e) {}
})

// ---------- 12. Início ----------

function atualizarTudo() {
  atualizarInicio()
  atualizarTalhoes()
  atualizarListaDeLotes()
  mostrarProcedencia()
}

const diasDaSemana = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
document.getElementById('data-hoje').innerText = `${diasDaSemana[hoje().getDay()]}, ${formatarData(hoje())}`

atualizarTudo()

// Abre a seção que estiver no endereço (ex.: #talhoes) ou o Início.
function secaoDoEndereco() {
  const nome = location.hash.slice(1)
  if (nome && document.getElementById('secao-' + nome)) {
    return nome
  }
  return null
}
mostrarSecao(secaoDoEndereco() || 'inicio')

// Botões Voltar e Avançar do navegador.
window.addEventListener('popstate', () => {
  const nome = secaoDoEndereco()
  if (nome) {
    mostrarSecao(nome, true)
  } else if (location.hash === '') {
    mostrarSecao('inicio', true)
  }
})
