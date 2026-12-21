# ArmárioPro — Projetista de Cozinha Planejada

Aplicação web interativa para projetar armários de cozinha planejados em formato **Linear (normal)** ou **em L (canto)**, com medidas em centímetros, cotas estilo planta arquitetônica, visualização 3D interativa, planta baixa, elevação frontal, bloqueio de janelas e exportação de ficha técnica em PDF (móvel por móvel).

[![ArmárioPro](armariopro.jpg)](https://ricardozago.github.io/armariopro/)

🔗 **Acesse online:** https://ricardozago.github.io/armariopro/

## Funcionalidades

- **Formatos, Idioma e Modelos Prontos**
  - Alterne entre **Linear (Normal)** e **Em L (Canto)** e entre **Português (PT)** e **Inglês (EN)**.
  - Modelos pré-configurados: *Cozinha em L Clássica (300×220 cm)*, *Linear Compacta (240 cm)*, *Linear Completa (340 cm)* e modelos vazios.
- **Medidas, Teto e Padrões de Marcenaria**
  - Dimensões configuráveis das paredes (Parede A e Parede B), **altura do teto / pé-direito (200–400 cm)**, altura da bancada, profundidade dos balcões/aéreos, rodapé/sóculo e vão entre bancada e aéreo.
- **Catálogo de Componentes**
  - **Balcões Inferiores**: Balcão Portas, Gaveteiro (4G), Balcão Pia / Cuba, Balcão Cooktop, **Cooktop 2 Gavetas (Fruteira)**, **Porta-Temperos**, **Porta-Pano de Prato (nicho aberto)** e **Canto em L** (com largura na Parede A e retorno na Parede B configuráveis).
  - **Armários Aéreos**: Aéreo Portas, Aéreo Basculante, Depurador / Coifa, Aéreo Geladeira, **Prateleiras (3 Níveis)** e **Aéreo Micro-ondas** (nicho inferior + portas superiores configuráveis).
  - **Colunas & Eletros**: Torre Quente, Paneleiro Alto, Espaço Geladeira e **Vassoureiro Deslizante** (com opção de inverter o lado interno).
  - **Aberturas**: Janela na parede com detecção automática de conflito (impede sobreposição de armários na área da janela).
- **3 Modos de Visualização, Abrir Portas e Mobile**
  - **3D Interativo**: rotação por arraste/toque, zoom por roda do mouse ou pinça (*pinch-to-zoom*), seleção por clique/toque, cotas externas de largura e altura e opção **Abrir Portas** para visualizar o interior (prateleiras, gavetas puxadas e vassoureiro).
  - **Planta Baixa (2D Topo)**: paredes, balcões, canto em L, aéreos tracejados, cuba/cooktop, janelas e cotas.
  - **Elevação Frontal**: vista frontal por parede com rodapé, bancada, aéreos e cotas.
  - **Responsivo para Celular**: navegação inferior dedicada (`Desenho`, `Componentes`, `Inspetor`) para uso confortável em telas pequenas.
- **Acabamentos e Validações**
  - Cores de MDF (Branco TX, Freijó Natural, Grafite Fosco, Verde Sálvia, Azul Petróleo), bancadas e puxadores.
  - Alertas de espaço excedido nas paredes, sobreposição entre módulos e conflito com janelas.
  - Cálculo estimado da área de MDF (`m²`).
- **Persistência, Exportação e PDF**
  - Salvamento automático no `localStorage` do navegador.
  - Exportação e importação do projeto em arquivo `.json`.
  - **Imprimir / PDF**: gera páginas individuais em alta definição para cada vista geral (3 ângulos 3D, **Corte Superior / Planta Baixa** e **Cortes Frontais** de cada parede), tabela resumo e **uma página dedicada para cada móvel** com suas especificações e 4 visões 3D.

## Estrutura do Projeto

```text
armario/
├── index.html   # Estrutura da interface e seções de impressão
├── styles.css   # Layout responsivo e regras @media print para PDF
├── app.js       # Estado, presets, validações e motores 2D/3D em Canvas
├── .gitignore   # Arquivos ignorados pelo Git
├── LICENSE      # Licença MIT
└── README.md    # Documentação do repositório
```

## Como Executar Localmente

O projeto não possui dependências externas nem etapa de build. Você pode abrir o arquivo `index.html` diretamente no navegador ou iniciar um servidor HTTP local:

```bash
# Clonar o repositório
git clone <url-do-seu-repositorio>
cd armario

# Iniciar servidor local com Python
python3 -m http.server 8080
```

Depois, acesse `http://localhost:8080` no navegador.

## Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
