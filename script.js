function mostrarInformacoes(aba, botaoClicado) {
    // Gerencia o estilo ativo dos botões superiores
    if(botaoClicado) {
        const botoes = document.querySelectorAll('.menu-botoes button');
        botoes.forEach(btn => btn.classList.remove('active'));
        botaoClicado.classList.add('active');
    }

    // Captura os elementos dinâmicos do HTML
    const tituloSecao = document.getElementById('titulo-secao');
    const listaCronograma = document.getElementById('lista-cronograma');
    const tituloTabela = document.getElementById('titulo-tabela');
    const tabelaCabecalho = document.getElementById('tabela-cabecalho');
    const tabelaLinhas = document.getElementById('tabela-linhas');

    if (aba === 'Notas') {
        tituloSecao.innerText = "Aulas de Hoje";
        
        listaCronograma.innerHTML = `
            <div class="aula-card">
                <div class="aula-info">
                    <span class="icon-aula">✏️</span>
                    <div><h3>Matemática</h3><p>📍 Sala 05 • Prof. Renato</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card">
                <div class="aula-info">
                    <span class="icon-aula">📚</span>
                    <div><h3>Português</h3><p>📍 Sala 05 • Profa. Maria</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>
            <div class="aula-card">
                <div class="aula-info">
                    <span class="icon-aula">🧪</span>
                    <div><h3>Física</h3><p>📍 Laboratório B • Prof. Marcos</p></div>
                </div>
                <div class="horario">10:30</div>
            </div>
        `;

        tituloTabela.innerText = "Quadro de Notas";
        tabelaCabecalho.innerHTML = `<tr><th>Português</th><th>Matemática</th><th>Ciências</th><th>História</th><th>Inglês</th></tr>`;
        tabelaLinhas.innerHTML = `<tr><td>9,0</td><td>8,5</td><td>8,0</td><td>9,2</td><td>7,8</td></tr>`;
    } 
    
    else if (aba === 'Frequencia') {
        tituloSecao.innerText = "Resumo de Frequência Geral";
        
        listaCronograma.innerHTML = `
            <div class="aula-card" style="border-left-color: #2ecc71;">
                <div class="aula-info">
                    <span class="icon-aula">📊</span>
                    <div><h3>Frequência Total: 96,6%</h3><p>Total de faltas acumuladas: 4 faltas</p></div>
                </div>
                <div class="horario" style="background-color: #e8f5e9; color: #2ecc71;">OK</div>
            </div>
        `;

        tituloTabela.innerText = "Frequência por Matéria";
        tabelaCabecalho.innerHTML = `<tr><th>Matéria</th><th>Aulas</th><th>Faltas</th><th>Presença</th><th>Status</th></tr>`;
        tabelaLinhas.innerHTML = `
            <tr><td>Português</td><td>24</td><td>0</td><td style="color:#2ecc71">100%</td><td>Regular</td></tr>
            <tr><td>Matemática</td><td>28</td><td>2</td><td style="color:#2ecc71">92,8%</td><td>Regular</td></tr>
            <tr><td>Física</td><td>18</td><td>2</td><td style="color:#2ecc71">88,8%</td><td>Regular</td></tr>
            <tr><td>História</td><td>16</td><td>0</td><td style="color:#2ecc71">100%</td><td>Regular</td></tr>
            <tr><td>Inglês</td><td>14</td><td>0</td><td style="color:#2ecc71">100%</td><td>Regular</td></tr>
        `;
    }

    else if (aba === 'Agenda') {
        tituloSecao.innerText = "Cronograma Semanal de Aulas";
        
        listaCronograma.innerHTML = `
            <div class="dia-semana-titulo" style="color: #0066cc;">📅 Segunda-Feira</div>
            <div class="aula-card" style="border-left-color: #0066cc;">
                <div class="aula-info">
                    <span class="icon-aula">✏️</span>
                    <div><h3>Matemática</h3><p>📍 Sala 05 • Prof. Renato</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #0066cc;">
                <div class="aula-info">
                    <span class="icon-aula">✏️</span>
                    <div><h3>Matemática</h3><p>📍 Sala 05 • Prof. Renato</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>

            <div class="dia-semana-titulo" style="color: #e67e22;">📅 Terça-Feira</div>
            <div class="aula-card" style="border-left-color: #e67e22;">
                <div class="aula-info">
                    <span class="icon-aula">📜</span>
                    <div><h3>História</h3><p>📍 Sala 03 • Prof. Cláudio</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #e67e22;">
                <div class="aula-info">
                    <span class="icon-aula">🌍</span>
                    <div><h3>Geografia</h3><p>📍 Sala 03 • Profa. Sandra</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>

            <div class="dia-semana-titulo" style="color: #2ecc71;">📅 Quarta-Feira</div>
            <div class="aula-card" style="border-left-color: #2ecc71;">
                <div class="aula-info">
                    <span class="icon-aula">📚</span>
                    <div><h3>Português</h3><p>📍 Sala 05 • Profa. Maria</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #2ecc71;">
                <div class="aula-info">
                    <span class="icon-aula">🧪</span>
                    <div><h3>Física</h3><p>📍 Laboratório B • Prof. Marcos</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>

            <div class="dia-semana-titulo" style="color: #9b59b6;">📅 Quinta-Feira</div>
            <div class="aula-card" style="border-left-color: #9b59b6;">
                <div class="aula-info">
                    <span class="icon-aula">🧬</span>
                    <div><h3>Biologia</h3><p>📍 Laboratório A • Profa. Ana</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #9b59b6;">
                <div class="aula-info">
                    <span class="icon-aula">💬</span>
                    <div><h3>Inglês</h3><p>📍 Sala 12 • Prof. John</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>

            <div class="dia-semana-titulo" style="color: #34495e;">📅 Sexta-Feira</div>
            <div class="aula-card" style="border-left-color: #34495e;">
                <div class="aula-info">
                    <span class="icon-aula">🎨</span>
                    <div><h3>Artes</h3><p>📍 Atelier de Artes • Profa. Carla</p></div>
                </div>
                <div class="horario">08:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #34495e;">
                <div class="aula-info">
                    <span class="icon-aula">⚽</span>
                    <div><h3>Educação Física</h3><p>📍 Quadra Poliesportiva • Prof. André</p></div>
                </div>
                <div class="horario">09:15</div>
            </div>
        `;

        tituloTabela.innerText = "Resumo Visual da Semana";
        tabelaCabecalho.innerHTML = `<tr><th>Seg</th><th>Ter</th><th>Qua</th><th>Qui</th><th>Sex</th></tr>`;
        tabelaLinhas.innerHTML = `
            <tr>
                <td>Matemática<br><small style="color:#64748b;">08:00</small></td>
                <td>História<br><small style="color:#64748b;">08:00</small></td>
                <td>Português<br><small style="color:#64748b;">08:00</small></td>
                <td>Biologia<br><small style="color:#64748b;">08:00</small></td>
                <td>Artes<br><small style="color:#64748b;">08:00</small></td>
            </tr>
            <tr>
                <td>Matemática<br><small style="color:#64748b;">09:15</small></td>
                <td>Geografia<br><small style="color:#64748b;">09:15</small></td>
                <td>Física<br><small style="color:#64748b;">09:15</small></td>
                <td>Inglês<br><small style="color:#64748b;">09:15</small></td>
                <td>Ed. Física<br><small style="color:#64748b;">09:15</small></td>
            </tr>
        `;
    } 
    
    else if (aba === 'Avisos') {
        tituloSecao.innerText = "Comunicados Importantes";
        
        listaCronograma.innerHTML = `
            <div class="aula-card" style="border-left-color: #e74c3c;">
                <div class="aula-info">
                    <span class="icon-aula">📢</span>
                    <div><h3>Reunião de Pais e Mestres</h3><p>Anfiteatro principal da escola</p></div>
                </div>
                <div class="horario">19:00</div>
            </div>
            <div class="aula-card" style="border-left-color: #2ecc71;">
                <div class="aula-info">
                    <span class="icon-aula">🎉</span>
                    <div><h3>Inscrições da Festa Junina</h3><p>Entregar a lista na secretaria</p></div>
                </div>
                <div class="horario">Até 30/06</div>
            </div>
        `;

        tituloTabela.innerText = "Últimos Avisos Gerais";
        tabelaCabecalho.innerHTML = `<tr><th>Data</th><th>Assunto</th><th colspan="3">Breve Descrição</th></tr>`;
        tabelaLinhas.innerHTML = `<tr><td>25/06</td><td>Gincana</td><td colspan="3">Pontuação parcial atualizada no mural.</td></tr>`;
    } 

    else if (aba === 'FAQ') {
        tituloSecao.innerText = "Dúvidas Frequentes (FAQ)";
        
        // Renderiza as perguntas expansíveis dinamicamente
        listaCronograma.innerHTML = `
            <div class="faq-box">
                <button class="faq-pergunta" onclick="alternarFaq(this)">Como faço para justificar uma falta? <span>▼</span></button>
                <div class="faq-resposta"><p>Você deve levar o atestado médico ou uma justificativa assinada pelos pais diretamente à secretaria da escola em até 48 horas após a falta.</p></div>
            </div>
            <div class="faq-box">
                <button class="faq-pergunta" onclick="alternarFaq(this)">Qual é a média para aprovação? <span>▼</span></button>
                <div class="faq-resposta"><p>A média bimestral para aprovação direta em qualquer matéria é 7,0. Caso fique abaixo, o aluno entra em recuperação paralela.</p></div>
            </div>
            <div class="faq-box">
                <button class="faq-pergunta" onclick="alternarFaq(this)">Esqueci minha senha do portal, e agora? <span>▼</span></button>
                <div class="faq-resposta"><p>Clique em "Esqueci minha senha" na tela de login ou vá até a coordenação do laboratório de informática para solicitar o reset do seu registro.</p></div>
            </div>
        `;

        // Altera a tabela inferior para funcionar como um mini-quadro de contatos úteis da escola
        tituloTabela.innerText = "Contatos de Suporte";
        tabelaCabecalho.innerHTML = `<tr><th>Setor</th><th>Telefone / Ramal</th><th>E-mail de Atendimento</th></tr>`;
        tabelaLinhas.innerHTML = `
            <tr><td>Secretaria</td><td>(41) 3322-1100</td><td>secretaria@escolafex.com.br</td></tr>
            <tr><td>Coordenação</td><td>Ramal 204</td><td>coordenacao@escolafex.com.br</td></tr>
        `;
    }
    
    else if (aba === 'Perfil') {
        tituloSecao.innerText = "Meus Dados Acadêmicos";
        
        listaCronograma.innerHTML = `
            <div class="aula-card" style="border-left-color: #2c3e50;">
                <div class="aula-info">
                    <span class="icon-aula">👤</span>
                    <div><h3>Carlos Eduardo Silva</h3><p>Matrícula Regularizada • Turno Matutino</p></div>
                </div>
                <div class="horario">Ativo</div>
            </div>
        `;

        tituloTabela.innerText = "Documentos e Registro";
        tabelaCabecalho.innerHTML = `<tr><th>Código CGM</th><th>R.A. Estagiário</th><th colspan="3">Turma Correspondente</th></tr>`;
        tabelaLinhas.innerHTML = `<tr><td>123456</td><td>98765-4</td><td colspan="3">3º Ano A - Ensino Médio</td></tr>`;
    }
}

// Função utilitária que controla a abertura e fechamento do FAQ (Efeito Sanfona)
function alternarFaq(botao) {
    const resposta = botao.nextElementSibling;
    const seta = botao.querySelector('span');
    
    if (resposta.style.maxHeight && resposta.style.maxHeight !== '0px') {
        resposta.style.maxHeight = '0px';
        seta.innerText = '▼';
    } else {
        resposta.style.maxHeight = resposta.scrollHeight + 'px';
        seta.innerText = '▲';
    }
}