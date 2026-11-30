# 🚀 Configuração do FacilitaPJE para GitHub Pages

## 📁 Estrutura Organizada

O projeto foi reorganizado seguindo as melhores práticas para GitHub Pages:

```
FacilitaPJE/
├── index.html                    # Início
├── sobre/index.html              # Sobre o sistema
├── passo-a-passo/index.html      # Fluxos do PJe
├── tutoriais/index.html          # Tutoriais
├── faq/index.html                # Perguntas frequentes
├── contato/index.html            # Contato
├── entrar/index.html             # Login e cadastro
├── login.html                    # Redirecionamento legado
├── README.md
├── .nojekyll
├── _config.yml
├── assets/
│   ├── css/
│   ├── js/
│   │   ├── common.js
│   │   └── pages/                # Scripts específicos de cada seção
│   ├── imagens/
│   │   ├── Como Fazer Inicial/
│   │   ├── Juntada/
│   │   ├── Consulta/
│   │   └── pje/
│   └── videos/
└── docs/GITHUB_PAGES_SETUP.md
```

Os estilos permanecem compartilhados em `assets/css/` para manter a aparência
consistente entre as páginas. Os links internos e recursos das páginas em
subpastas usam caminhos relativos, compatíveis com o subcaminho `/FacilitaPJE/`
do GitHub Pages.

## 🔧 Configuração do GitHub Pages

### 1. **Upload dos Arquivos**

**Opção A - Upload Manual:**
1. Acesse: https://github.com/JarlecyPj/FacilitaPJE
2. Clique em **"Add file"** → **"Upload files"**
3. Arraste e solte todos os arquivos da pasta organizada
4. Commit: `"Initial commit: FacilitaPJE - Estrutura organizada para GitHub Pages"`

**Opção B - Git (se instalado):**
```bash
git init
git add .
git commit -m "Initial commit: FacilitaPJE - Estrutura organizada para GitHub Pages"
git branch -M main
git remote add origin https://github.com/JarlecyPj/FacilitaPJE.git
git push -u origin main
```

### 2. **Ativar GitHub Pages**

1. Vá para **Settings** do repositório
2. Role até **Pages** no menu lateral
3. Em **Source**, selecione **Deploy from a branch**
4. Escolha **main** branch
5. Clique em **Save**

### 3. **Configurações Adicionais**

**Branch Protection (Recomendado):**
1. Vá para **Settings** → **Branches**
2. Clique em **Add rule**
3. Configure proteção para a branch main

**Custom Domain (Opcional):**
1. Em **Pages**, adicione um domínio personalizado
2. Configure DNS conforme instruções

## 🌐 Acesso ao Site

Após a configuração, o site estará disponível em:
- **URL Principal**: https://jarlecypj.github.io/FacilitaPJE/
- **Tempo de Deploy**: 1-10 minutos após push

## ✅ Verificações Pós-Deploy

### 1. **Teste de Funcionalidades**
- [ ] Página carrega corretamente
- [ ] Menu de navegação funciona
- [ ] Imagens carregam na galeria
- [ ] Modal de imagens funciona
- [ ] Vídeo reproduz no modal
- [ ] Design responsivo funciona

### 2. **Teste de Performance**
- [ ] Site carrega rapidamente
- [ ] Imagens otimizadas
- [ ] Vídeos carregam corretamente
- [ ] Sem erros no console

### 3. **Teste de Compatibilidade**
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile (iOS/Android)

## 🔧 Solução de Problemas

### **Imagens não carregam:**
- Verifique se as pastas de imagens em `assets/imagens/` foram enviadas
- Confirme os caminhos relativos em `assets/js/pages/passo-a-passo.js`
- Teste URLs diretas das imagens

### **Vídeo não reproduz:**
- Verifique se a pasta `assets/videos/` foi enviada
- Confirme o caminho no HTML
- Teste URL direta do vídeo

### **CSS não aplica:**
- Verifique se `assets/css/styles.css` foi enviado
- Confirme o caminho no HTML
- Limpe cache do navegador

### **JavaScript não funciona:**
- Verifique se `assets/js/common.js` e os scripts em `assets/js/pages/` foram enviados
- Confirme os caminhos nos HTML de cada página
- Verifique console para erros

## 📊 Monitoramento

### **GitHub Pages Status:**
- Acesse: https://github.com/JarlecyPj/FacilitaPJE/actions
- Verifique status dos deploys

### **Analytics (Opcional):**
- Adicione Google Analytics
- Configure GitHub Pages analytics
- Monitore performance

## 🚀 Melhorias Futuras

### **Performance:**
- [ ] Minificar CSS/JS
- [ ] Otimizar imagens
- [ ] Implementar lazy loading
- [ ] Adicionar service worker

### **SEO:**
- [ ] Meta tags otimizadas
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Open Graph tags

### **Funcionalidades:**
- [ ] Mais tutoriais em vídeo
- [ ] Sistema de busca
- [ ] Modo escuro
- [ ] PWA

## 📞 Suporte

Se encontrar problemas:
1. Verifique este guia
2. Consulte a documentação do GitHub Pages
3. Abra uma issue no repositório
4. Entre em contato via formulário do site

---

**FacilitaPJE** - Estrutura otimizada para GitHub Pages 🚀
