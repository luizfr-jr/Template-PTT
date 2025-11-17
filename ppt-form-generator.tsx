import React, { useState } from 'react';
import { Upload, Eye, FileText, Heart, Baby } from 'lucide-react';

export default function PPTGenerator() {
  const [formData, setFormData] = useState({
    aluno: '', orientador: '', banca1: '', banca2: '', banca3: '', data: '',
    tituloPort: '', tituloIng: '', linhaPesquisa: '', participantes: '',
    objetivo: '', finalidade: '', referencial: '', descricao: '', relevancia: '',
    observacoes: '', impactoNivel: '', impactoDemanda: '', impactoObjetivo: '',
    impactoArea: '', impactoTipo: '', impactoTipoDesc: '', replicabilidade: '',
    replicabilidadeDesc: '', abrangencia: '', complexidade: '', complexidadeDesc: '',
    inovacao: '', inovacaoDesc: '', setor: '', vinculoPDI: '', fomento: '',
    codigoProjeto: '', codigoRegistro: '', estagioTecnologia: '', transferencia: '',
    url: '', divulgacao: ''
  });

  const [anexos, setAnexos] = useState([]);
  const [showLatex, setShowLatex] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newAnexos = files.map(file => ({
      name: file.name,
      data: URL.createObjectURL(file)
    }));
    setAnexos(prev => [...prev, ...newAnexos]);
  };

  const removeAnexo = (index) => {
    setAnexos(prev => prev.filter((_, i) => i !== index));
  };

  const generateLatex = () => {
    const esc = (text) => {
      if (!text) return '';
      return text
        .replace(/\\/g, '\\textbackslash{}')
        .replace(/[&%$#_{}]/g, '\\$&')
        .replace(/~/g, '\\textasciitilde{}')
        .replace(/\^/g, '\\textasciicircum{}');
    };

    const chk = (opt, sel) => {
      const filled = '\\tikz[baseline=-0.5ex]\\fill[rosaprincipal] (0,0) circle (0.12cm);';
      const empty = '\\tikz[baseline=-0.5ex]\\draw[rosaprincipal,thick] (0,0) circle (0.12cm);';
      return opt === sel ? filled : empty;
    };

    const anexosList = anexos.length > 0 
      ? anexos.map((a, i) => `\\begin{center}\n\\includegraphics[width=0.75\\textwidth]{${a.name}}\n\\end{center}\n${i < anexos.length - 1 ? '\\vspace{0.5cm}' : ''}`).join('\n')
      : '\\color{roxodna}\\textit{Nenhum anexo adicionado.}';

    return `\\documentclass[12pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[portuguese]{babel}
\\usepackage{geometry}
\\usepackage{graphicx}
\\usepackage{tcolorbox}
\\usepackage{fancyhdr}
\\usepackage{xcolor}
\\usepackage{tikz}
\\usepackage{background}
\\usepackage{titlesec}

\\definecolor{rosaprincipal}{RGB}{239,101,125}
\\definecolor{azulufn}{RGB}{0,75,135}
\\definecolor{azulclaro}{RGB}{41,171,226}
\\definecolor{verdedna}{RGB}{100,160,140}
\\definecolor{roxodna}{RGB}{111,109,149}

\\geometry{left=2.5cm,right=2.5cm,top=3cm,bottom=2.5cm}

\\backgroundsetup{
  scale=1, angle=0, opacity=0.04,
  contents={\\begin{tikzpicture}[remember picture,overlay]
    \\node at (current page.north east)[xshift=-2cm,yshift=-2cm] {
      \\begin{tikzpicture}
        \\foreach \\y in {0,0.3,...,4} {
          \\fill[verdedna] (0.2*sin \\y*180,\\y) circle (0.08);
          \\fill[roxodna] (-0.2*sin \\y*180,\\y) circle (0.08);
        }
      \\end{tikzpicture}
    };
  \\end{tikzpicture}}
}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyhead[L]{\\small\\color{azulufn}\\textbf{PPGSMI - UFN}}
\\fancyhead[R]{\\small\\color{rosaprincipal} Produto Técnico-Tecnológico}
\\fancyfoot[C]{\\color{azulufn}\\thepage}
\\renewcommand{\\headrulewidth}{0.5pt}
\\renewcommand{\\headrule}{\\hbox to\\headwidth{\\color{azulclaro}\\leaders\\hrule height \\headrulewidth\\hfill}}

\\titleformat{\\section}{\\color{rosaprincipal}\\normalfont\\Large\\bfseries}{}{0em}{}[\\color{azulclaro}\\titlerule]

\\begin{document}

\\begin{titlepage}
\\thispagestyle{empty}
\\IfFileExists{Nova_capa_3.jpg}{
  \\includegraphics[width=\\paperwidth,height=\\paperheight]{Nova_capa_3.jpg}
  \\vspace*{-\\paperheight}
  \\vspace*{0.7\\paperheight}
  \\begin{center}
  \\begin{tcolorbox}[colback=white,colframe=rosaprincipal,width=0.85\\textwidth,arc=5mm,boxrule=2pt]
  \\centering
  {\\Large\\color{azulufn}\\textbf{PRODUTO TÉCNICO-TECNOLÓGICO}}\\\\[0.5cm]
  \\textbf{\\color{rosaprincipal}ALUNO:} \\color{azulufn}${esc(formData.aluno)}\\\\
  \\textbf{\\color{rosaprincipal}ORIENTADOR:} \\color{azulufn}${esc(formData.orientador)}\\\\[0.3cm]
  \\textbf{\\color{azulufn}BANCA:} \\color{roxodna}${esc(formData.banca1)}, ${esc(formData.banca2)}, ${esc(formData.banca3)}\\\\
  \\textbf{\\color{azulufn}DATA:} \\color{roxodna}${esc(formData.data)}
  \\end{tcolorbox}
  \\end{center}
}{
  \\centering
  \\vspace*{3cm}
  {\\Huge\\color{rosaprincipal}\\textbf{saúde materno infantil}}\\\\[1cm]
  {\\Large\\color{azulufn}\\textbf{PRODUTO TÉCNICO-TECNOLÓGICO}}\\\\[2cm]
  \\textbf{\\color{rosaprincipal}ALUNO:} ${esc(formData.aluno)}\\\\
  \\textbf{\\color{rosaprincipal}ORIENTADOR:} ${esc(formData.orientador)}
}
\\end{titlepage}

\\section*{\\color{rosaprincipal}1. Título do Produto}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
\\textbf{\\color{azulufn}Português:} \\color{verdedna}${esc(formData.tituloPort)}\\\\
\\textbf{\\color{azulufn}Inglês:} \\color{verdedna}${esc(formData.tituloIng)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}2. Linha de Pesquisa}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
${chk('Atenção integral à saúde materna, neonatal e infantil', formData.linhaPesquisa)} Atenção integral à saúde materna, neonatal e infantil\\\\
${chk('Organização e gestão da rede de atenção à saúde materno infantil', formData.linhaPesquisa)} Organização e gestão da rede de atenção à saúde materno infantil
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}3. Participação}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
\\color{roxodna}${esc(formData.participantes)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}4. Objetivo}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
\\color{verdedna}${esc(formData.objetivo)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}5. Finalidade}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
\\color{roxodna}${esc(formData.finalidade)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}6. Referencial teórico}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
\\color{verdedna}${esc(formData.referencial)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}7. Descrição}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
\\color{roxodna}${esc(formData.descricao)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}8. Relevância}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
\\color{verdedna}${esc(formData.relevancia)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}9. Observações}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
\\color{roxodna}${esc(formData.observacoes)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}10. Impacto - Nível}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
${chk('Alto', formData.impactoNivel)} Alto \\quad ${chk('Médio', formData.impactoNivel)} Médio \\quad ${chk('Baixo', formData.impactoNivel)} Baixo
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}11. Impacto - Demanda}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
${chk('Espontâneo', formData.impactoDemanda)} Espontâneo \\quad ${chk('Por concorrência', formData.impactoDemanda)} Por concorrência \\quad ${chk('Contratada', formData.impactoDemanda)} Contratada
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}12. Impacto - Objetivo}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
${chk('Experimental', formData.impactoObjetivo)} Experimental\\\\
${chk('Solução de um problema previamente identificado', formData.impactoObjetivo)} Solução de um problema previamente identificado\\\\
${chk('Sem um foco de aplicação inicialmente definido', formData.impactoObjetivo)} Sem um foco de aplicação inicialmente definido
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}13. Impacto - Área}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
${chk('Econômico', formData.impactoArea)} Econômico \\quad ${chk('Saúde', formData.impactoArea)} Saúde \\quad ${chk('Ensino', formData.impactoArea)} Ensino \\quad ${chk('Social', formData.impactoArea)} Social\\\\
${chk('Ambiental', formData.impactoArea)} Ambiental \\quad ${chk('Científico', formData.impactoArea)} Científico \\quad ${chk('Aprendizagem', formData.impactoArea)} Aprendizagem \\quad ${chk('Cultural', formData.impactoArea)} Cultural
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}14. Impacto - Tipo}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
${chk('Real', formData.impactoTipo)} Real \\quad ${chk('Potencial', formData.impactoTipo)} Potencial\\\\
\\textbf{Descrição:} \\color{verdedna}${esc(formData.impactoTipoDesc)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}15. Replicabilidade}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
${chk('Sim', formData.replicabilidade)} Sim \\quad ${chk('Não', formData.replicabilidade)} Não\\\\
\\textbf{Descrição:} \\color{roxodna}${esc(formData.replicabilidadeDesc)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}16. Abrangência}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
${chk('Internacional', formData.abrangencia)} Internacional \\quad ${chk('Nacional', formData.abrangencia)} Nacional \\quad ${chk('Regional', formData.abrangencia)} Regional \\quad ${chk('Local', formData.abrangencia)} Local
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}17. Complexidade}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
${chk('Alta', formData.complexidade)} Alta \\quad ${chk('Média', formData.complexidade)} Média \\quad ${chk('Baixa', formData.complexidade)} Baixa\\\\
\\textbf{Descrição:} \\color{verdedna}${esc(formData.complexidadeDesc)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}18. Inovação}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
${chk('Alto teor inovativo', formData.inovacao)} Alto teor inovativo\\\\
${chk('Médio teor inovativo', formData.inovacao)} Médio teor inovativo\\\\
${chk('Baixo teor inovativo', formData.inovacao)} Baixo teor inovativo\\\\
${chk('Sem Inovação', formData.inovacao)} Sem Inovação\\\\
\\textbf{Descrição:} \\color{roxodna}${esc(formData.inovacaoDesc)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}19. Setor}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
\\color{verdedna}${esc(formData.setor)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}20. Vínculo PDI}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
${chk('Sim', formData.vinculoPDI)} Sim \\quad ${chk('Não', formData.vinculoPDI)} Não
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}21. Fomento}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
${chk('Financiamento', formData.fomento)} Financiamento \\quad ${chk('Cooperação', formData.fomento)} Cooperação\\\\
\\textbf{Código:} \\color{roxodna}${esc(formData.codigoProjeto)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}22. Propriedade Intelectual}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
\\textbf{Código:} \\color{verdedna}${esc(formData.codigoRegistro)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}23. Estágio}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
${chk('Piloto/Protótipo', formData.estagioTecnologia)} Piloto/Protótipo \\quad ${chk('Finalizado e implantado', formData.estagioTecnologia)} Finalizado e implantado \\quad ${chk('Em teste', formData.estagioTecnologia)} Em teste
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}24. Transferência}
\\begin{tcolorbox}[colback=roxodna!5,colframe=roxodna!50]
${chk('Sim', formData.transferencia)} Sim \\quad ${chk('Não', formData.transferencia)} Não
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}25. URL}
\\begin{tcolorbox}[colback=rosaprincipal!5,colframe=rosaprincipal!50]
\\texttt{\\color{azulufn}${esc(formData.url)}}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}26. Divulgação}
\\begin{tcolorbox}[colback=azulclaro!5,colframe=azulclaro!50]
\\color{verdedna}${esc(formData.divulgacao)}
\\end{tcolorbox}

\\section*{\\color{rosaprincipal}27. Anexos}
\\begin{tcolorbox}[colback=verdedna!5,colframe=verdedna!50]
${anexosList}
\\end{tcolorbox}

\\end{document}`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateLatex());
    alert('Código LaTeX copiado!');
  };

  const campos = [
    { num: 3, label: 'Participação', name: 'participantes', color: 'pink' },
    { num: 4, label: 'Objetivo', name: 'objetivo', color: 'purple' },
    { num: 5, label: 'Finalidade (255 caracteres)', name: 'finalidade', color: 'teal', maxLength: 255 },
    { num: 6, label: 'Referencial teórico', name: 'referencial', color: 'pink' },
    { num: 7, label: 'Descrição', name: 'descricao', color: 'purple' },
    { num: 8, label: 'Relevância', name: 'relevancia', color: 'teal' },
    { num: 9, label: 'Observações', name: 'observacoes', color: 'pink' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-teal-50 p-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 p-8 text-white">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Heart className="w-12 h-12" fill="white" />
              <Baby className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-bold text-center mb-2">Produto Técnico-Tecnológico</h1>
            <p className="text-center text-lg opacity-90">Programa de Pós-Graduação em Saúde Materno Infantil</p>
            <p className="text-center text-sm opacity-80 mt-2">Universidade Franciscana</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="space-y-8">
            {/* Identificação */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">Identificação</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Aluno</label>
                  <input type="text" name="aluno" value={formData.aluno} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Orientador</label>
                  <input type="text" name="orientador" value={formData.orientador} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition" />
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Banca Avaliadora</label>
                {['banca1', 'banca2', 'banca3'].map((b, i) => (
                  <input key={b} type="text" name={b} value={formData[b]} onChange={handleChange} placeholder={`Membro ${i + 1}`}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
                ))}
              </div>
              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Data</label>
                <input type="date" name="data" value={formData.data} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent transition" />
              </div>
            </section>

            {/* Título */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">1. Título do Produto</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Português</label>
                  <input type="text" name="tituloPort" value={formData.tituloPort} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Inglês</label>
                  <input type="text" name="tituloIng" value={formData.tituloIng} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
                </div>
              </div>
            </section>

            {/* Linha de Pesquisa */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">2. Linha de Pesquisa</h2>
              <div className="space-y-3">
                {['Atenção integral à saúde materna, neonatal e infantil', 'Organização e gestão da rede de atenção à saúde materno infantil'].map(opt => (
                  <label key={opt} className="flex items-start space-x-3 p-4 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                    <input type="radio" name="linhaPesquisa" value={opt} checked={formData.linhaPesquisa === opt} onChange={handleChange} className="mt-1 text-teal-600 w-5 h-5" />
                    <span className="text-sm flex-1">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Campos de texto */}
            {campos.map(field => (
              <section key={field.name} className={`border-l-4 border-${field.color}-400 pl-6 bg-${field.color}-50 p-6 rounded-r-lg`}>
                <h2 className={`text-2xl font-bold text-${field.color}-600 mb-6`}>{field.num}. {field.label}</h2>
                <textarea name={field.name} value={formData[field.name]} onChange={handleChange} rows="5" maxLength={field.maxLength}
                  className={`w-full px-4 py-3 border-2 border-${field.color}-200 rounded-lg focus:ring-2 focus:ring-${field.color}-400 focus:border-transparent transition resize-none`} />
                {field.maxLength && <p className="text-xs text-gray-500 mt-1">{formData[field.name].length}/{field.maxLength} caracteres</p>}
              </section>
            ))}

            {/* Continue com as demais seções seguindo o mesmo padrão simplificado... */}
            
            {/* Impacto - Nível */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">10. Impacto - Nível</h2>
              <div className="space-y-2">
                {['Alto', 'Médio', 'Baixo'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-100 cursor-pointer transition">
                    <input type="radio" name="impactoNivel" value={opt} checked={formData.impactoNivel === opt} onChange={handleChange} className="text-purple-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Impacto - Demanda */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">11. Impacto - Demanda</h2>
              <div className="space-y-2">
                {['Espontâneo', 'Por concorrência', 'Contratada'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                    <input type="radio" name="impactoDemanda" value={opt} checked={formData.impactoDemanda === opt} onChange={handleChange} className="text-teal-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Impacto - Objetivo */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">12. Impacto - Objetivo</h2>
              <div className="space-y-2">
                {['Experimental', 'Solução de um problema previamente identificado', 'Sem um foco de aplicação inicialmente definido'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-pink-200 rounded-lg hover:bg-pink-100 cursor-pointer transition">
                    <input type="radio" name="impactoObjetivo" value={opt} checked={formData.impactoObjetivo === opt} onChange={handleChange} className="text-pink-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Impacto - Área */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">13. Impacto - Área impactada</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {['Econômico', 'Saúde', 'Ensino', 'Social', 'Ambiental', 'Científico', 'Aprendizagem', 'Cultural'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-100 cursor-pointer transition">
                    <input type="radio" name="impactoArea" value={opt} checked={formData.impactoArea === opt} onChange={handleChange} className="text-purple-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Impacto - Tipo */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">14. Impacto - Tipo</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  {['Real', 'Potencial'].map(opt => (
                    <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                      <input type="radio" name="impactoTipo" value={opt} checked={formData.impactoTipo === opt} onChange={handleChange} className="text-teal-600 w-5 h-5" />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição (255 caracteres)</label>
                  <textarea name="impactoTipoDesc" value={formData.impactoTipoDesc} onChange={handleChange} maxLength="255" rows="3"
                    className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent transition resize-none" />
                  <p className="text-xs text-gray-500 mt-1">{formData.impactoTipoDesc.length}/255 caracteres</p>
                </div>
              </div>
            </section>

            {/* Replicabilidade */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">15. Replicabilidade</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  {['Sim', 'Não'].map(opt => (
                    <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-pink-200 rounded-lg hover:bg-pink-100 cursor-pointer transition">
                      <input type="radio" name="replicabilidade" value={opt} checked={formData.replicabilidade === opt} onChange={handleChange} className="text-pink-600 w-5 h-5" />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                  <textarea name="replicabilidadeDesc" value={formData.replicabilidadeDesc} onChange={handleChange} rows="4"
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition resize-none" />
                </div>
              </div>
            </section>

            {/* Abrangência */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">16. Abrangência territorial</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {['Internacional', 'Nacional', 'Regional', 'Local'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-purple-200 rounded-lg hover:bg-purple-100 cursor-pointer transition">
                    <input type="radio" name="abrangencia" value={opt} checked={formData.abrangencia === opt} onChange={handleChange} className="text-purple-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Complexidade */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">17. Complexidade</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  {['Alta', 'Média', 'Baixa'].map(opt => (
                    <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                      <input type="radio" name="complexidade" value={opt} checked={formData.complexidade === opt} onChange={handleChange} className="text-teal-600 w-5 h-5" />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                  <textarea name="complexidadeDesc" value={formData.complexidadeDesc} onChange={handleChange} rows="4"
                    className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent transition resize-none" />
                </div>
              </div>
            </section>

            {/* Inovação */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">18. Inovação</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  {['Alto teor inovativo', 'Médio teor inovativo', 'Baixo teor inovativo', 'Sem Inovação'].map(opt => (
                    <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-pink-200 rounded-lg hover:bg-pink-100 cursor-pointer transition">
                      <input type="radio" name="inovacao" value={opt} checked={formData.inovacao === opt} onChange={handleChange} className="text-pink-600 w-5 h-5" />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Descrição</label>
                  <textarea name="inovacaoDesc" value={formData.inovacaoDesc} onChange={handleChange} rows="4"
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition resize-none" />
                </div>
              </div>
            </section>

            {/* Setor */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">19. Setor da sociedade beneficiado</h2>
              <select name="setor" value={formData.setor} onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition">
                <option value="">Selecione...</option>
                <option>Agricultura, pecuária, prod. florestal, pesca e aquicultura</option>
                <option>Indústria de transformação</option>
                <option>Água, esgoto, atividades de gestão de resíduos e descontaminação</option>
                <option>Construção</option>
                <option>Comércio, reparação e veículos automotores e motocicletas</option>
                <option>Transporte, armazenagem e correio</option>
                <option>Alojamento e alimentação</option>
                <option>Informação e comunicação</option>
                <option>Atividades financeiras, de seguros e serviços relacionados</option>
                <option>Atividades imobiliárias</option>
                <option>Atividades profissionais, científicas e técnicas</option>
                <option>Atividades administrativas e serviços complementares</option>
                <option>Administração pública, defesa e seguridade social</option>
                <option>Educação</option>
                <option>Saúde humana e serviços sociais</option>
                <option>Artes, cultura, esporte e recreação</option>
                <option>Outras atividades de serviços</option>
                <option>Serviços domésticos</option>
                <option>Organismos internacionais e outras instituições extraterritoriais</option>
              </select>
            </section>

            {/* Vínculo PDI */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">20. Declaração de vínculo com o PDI</h2>
              <div className="space-y-2">
                {['Sim', 'Não'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                    <input type="radio" name="vinculoPDI" value={opt} checked={formData.vinculoPDI === opt} onChange={handleChange} className="text-teal-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Fomento */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">21. Fomento</h2>
              <div className="space-y-4">
                <div className="space-y-2">
                  {['Financiamento', 'Cooperação'].map(opt => (
                    <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-pink-200 rounded-lg hover:bg-pink-100 cursor-pointer transition">
                      <input type="radio" name="fomento" value={opt} checked={formData.fomento === opt} onChange={handleChange} className="text-pink-600 w-5 h-5" />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Código do projeto</label>
                  <input type="text" name="codigoProjeto" value={formData.codigoProjeto} onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-400 focus:border-transparent transition" />
                </div>
              </div>
            </section>

            {/* Registro PI */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">22. Registro/depósito de propriedade intelectual</h2>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Código de registro</label>
                <input type="text" name="codigoRegistro" value={formData.codigoRegistro} onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
              </div>
            </section>

            {/* Estágio */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">23. Estágio da tecnologia</h2>
              <div className="space-y-2">
                {['Piloto/Protótipo', 'Finalizado e implantado', 'Em teste'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-teal-200 rounded-lg hover:bg-teal-100 cursor-pointer transition">
                    <input type="radio" name="estagioTecnologia" value={opt} checked={formData.estagioTecnologia === opt} onChange={handleChange} className="text-teal-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Transferência */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">24. Transferência de tecnologia/conhecimento</h2>
              <div className="space-y-2">
                {['Sim', 'Não'].map(opt => (
                  <label key={opt} className="flex items-center space-x-3 p-3 border-2 border-pink-200 rounded-lg hover:bg-pink-100 cursor-pointer transition">
                    <input type="radio" name="transferencia" value={opt} checked={formData.transferencia === opt} onChange={handleChange} className="text-pink-600 w-5 h-5" />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* URL */}
            <section className="border-l-4 border-purple-400 pl-6 bg-purple-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-purple-600 mb-6">25. Endereço do Produto Técnico-Tecnológico - URL</h2>
              <input type="url" name="url" value={formData.url} onChange={handleChange} placeholder="https://"
                className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent transition" />
            </section>

            {/* Divulgação */}
            <section className="border-l-4 border-teal-400 pl-6 bg-teal-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-teal-600 mb-6">26. Divulgação</h2>
              <textarea name="divulgacao" value={formData.divulgacao} onChange={handleChange} rows="5" placeholder="Inserir foto/imagens e reportagens com link"
                className="w-full px-4 py-3 border-2 border-teal-200 rounded-lg focus:ring-2 focus:ring-teal-400 focus:border-transparent transition resize-none" />
            </section>

            {/* Anexos */}
            <section className="border-l-4 border-pink-400 pl-6 bg-pink-50 p-6 rounded-r-lg">
              <h2 className="text-2xl font-bold text-pink-600 mb-6">27. Anexos</h2>
              <div className="space-y-4">
                <label className="flex-1 cursor-pointer">
                  <div className="flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed border-pink-300 rounded-xl hover:border-pink-500 transition-all bg-white hover:bg-pink-50">
                    <Upload className="w-6 h-6 text-pink-500" />
                    <span className="text-sm font-semibold text-pink-600">Carregar imagens dos anexos</span>
                  </div>
                  <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                
                {anexos.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-gray-700">Imagens carregadas ({anexos.length}):</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {anexos.map((anexo, index) => (
                        <div key={index} className="relative group">
                          <img src={anexo.data} alt={anexo.name} className="w-full h-40 object-cover rounded-lg border-2 border-pink-200 shadow-md" />
                          <button onClick={() => removeAnexo(index)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600 font-bold">
                            ×
                          </button>
                          <p className="text-xs text-gray-600 mt-2 truncate font-medium">{anexo.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
            
            {/* Botões */}
            <div className="flex gap-4 pt-8 border-t-4 border-pink-200">
              <button onClick={() => setShowLatex(!showLatex)}
                className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-8 py-4 rounded-xl hover:from-purple-600 hover:to-purple-700 transition-all font-bold text-lg shadow-lg">
                <Eye className="w-6 h-6" /> {showLatex ? 'Ocultar' : 'Visualizar'} LaTeX
              </button>
              <button onClick={copyToClipboard}
                className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-8 py-4 rounded-xl hover:from-teal-600 hover:to-teal-700 transition-all font-bold text-lg shadow-lg">
                <FileText className="w-6 h-6" /> Copiar LaTeX
              </button>
            </div>

            {showLatex && (
              <section className="bg-gray-50 p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">Código LaTeX</h2>
                <pre className="bg-white p-4 rounded border overflow-x-auto text-xs max-h-96 overflow-y-auto">{generateLatex()}</pre>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}