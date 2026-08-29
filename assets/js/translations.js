/**
 * Dicionário de traduções do portfólio.
 *
 * Formato: objeto JS (não .json) de propósito — assim o arquivo é carregado por
 * <script> síncrono, sem fetch. Isso evita CORS ao abrir o site via file://,
 * elimina uma requisição extra e impede o "flash" de texto no idioma errado.
 *
 * Para adicionar um idioma: crie uma nova chave raiz (ex.: "es") com a mesma
 * estrutura e registre o código em SUPPORTED dentro de assets/js/i18n.js.
 */
window.I18N = {
  /* ------------------------------------------------------------------ */
  /* PORTUGUÊS                                                          */
  /* ------------------------------------------------------------------ */
  pt: {
    // Nomes de idioma ficam sempre no próprio idioma (Português / English),
    // convenção usual em seletores — não mudam ao trocar a língua da página.
    lang: {
      label: "Idioma",
      pt: "Português",
      en: "English",
    },

    nav: {
      home: "INÍCIO",
      about: "SOBRE",
      services: "SERVIÇOS",
      projects: "PROJETOS",
      certificates: "CERTIFICADOS",
      contact: "CONTATO",
    },

    footer: {
      rights: "Todos os direitos reservados",
      developed: "Desenvolvido",
    },

    meta: {
      home: {
        title: "Vitor Norton │ Desenvolvedor Fullstack",
        description:
          "Norton Developer: Soluções digitais personalizadas para elevar sua presença online. Criação de sites, otimização de SEO, e-commerce e muito mais. Transforme suas ideias digitais em realidade com Norton Developer.",
      },
      about: {
        title: "Vitor Norton │ Desenvolvedor Fullstack",
        description:
          "Portfólio de Vitor Norton, Desenvolvedor Full Stack em formação. Projetos em React, JavaScript, TypeScript, Node.js, Python, PHP, MySQL, Supabase, UI/UX, análise de dados e aplicações publicadas na Play Store.",
      },
      services: {
        title: "Vitor Norton │ Serviços",
        description:
          "Norton Developer: Soluções digitais personalizadas para elevar sua presença online. Criação de sites, otimização de SEO, e-commerce e muito mais.",
      },
      projects: {
        title: "Vitor Norton │ Projetos",
        description:
          "Projetos desenvolvidos por Vitor Norton - Desenvolvedor Fullstack. Soluções digitais reais para clientes reais.",
      },
      certificates: {
        title: "Vitor Norton │ Certificados",
        description:
          "Certificados e credenciais de Vitor Norton - Desenvolvedor Fullstack. Veja minha linha de formação focada em Cloud, React, Node e muito mais.",
      },
      contact: {
        title: "Vitor Norton │ Contato",
        description:
          "Entre em contato com Vitor Norton, Desenvolvedor Fullstack. Vamos transformar suas ideias digitais em realidade.",
      },
    },

    home: {
      role: "Desenvolvedor",
      typedWords: ["Freelancer", "Criativo", "Web", "Empreendedor", "SEO"],
    },

    about: {
      eyebrow: "Conheça um pouco",
      title: "SOBRE MIM",
      greeting: "Olá, me chamo Vitor Norton",
      p1: "Sou Desenvolvedor Full Stack em formação, estudante de Ciência da Computação, com experiência prática na criação de aplicações web, mobile e soluções digitais orientadas a resultado. Minha trajetória une desenvolvimento de software, marketing digital, dados, automação e visão de produto.",
      p2: "Tenho desenvolvido projetos com React, JavaScript, TypeScript, Node.js, Python, PHP, MySQL, Supabase, Tailwind CSS e Figma, incluindo aplicações com autenticação, consumo de APIs, back-end separado, interface responsiva e publicação real, como apps disponíveis na Play Store.",
      p3: "Meu objetivo é construir soluções escaláveis, intuitivas e úteis, combinando código, experiência do usuário e análise de dados para resolver problemas reais. Atualmente, sigo evoluindo como Desenvolvedor Full Stack, com foco em aplicações modernas, produto digital e tecnologia aplicada de forma estratégica.",
      btnAgency: "Minha Agência",
      btnCv: "Download CV",
    },

    skills: {
      eyebrow: "Conheça um pouco minhas",
      title: "Habilidades",
      description:
        "Tenho experiência prática com desenvolvimento web e full stack, utilizando tecnologias como HTML5, CSS3, JavaScript, TypeScript, React, Angular, Node.js, Express, PHP, Python, Java, MySQL, Supabase, Tailwind CSS, Bootstrap, Git, GitHub e Figma. Também venho aprofundando meus conhecimentos em Data Science, Power BI, IA, UX/UI e boas práticas de arquitetura, buscando criar aplicações funcionais, responsivas, bem estruturadas e orientadas à experiência do usuário.",
      softTitle: "Soft skills",
      soft: {
        communication: "Comunicação",
        collaboration: "Colaboração",
        problemSolving: "Resolução de problemas",
        adaptability: "Adaptabilidade",
        organization: "Organização",
        criticalThinking: "Pensamento crítico",
        creativity: "Criatividade",
        selfLearning: "Autodidatismo",
        productVision: "Visão de produto",
        continuousLearning: "Aprendizado contínuo",
      },
    },

    services: {
      eyebrow: "Como posso te ajudar",
      title: "Explore meus serviços",
      custom: {
        title: "Sites Sob Medida",
        desc: "Crio soluções web únicas, totalmente adaptadas às suas necessidades e objetivos comerciais.",
      },
      speed: {
        title: "Acelere Seu Site",
        desc: "Melhore a performance e a velocidade do seu site para oferecer uma experiência superior aos seus usuários.",
      },
      deep: {
        title: "Personalização Profunda",
        desc: "Adaptações técnicas avançadas que alinham seu site às exigências específicas do seu negócio.",
      },
      support: {
        title: "Suporte Confiável",
        desc: "Ofereço suporte técnico contínuo para garantir que seu site esteja sempre operacional e eficiente.",
      },
      seo: {
        title: "Estratégias de SEO",
        desc: "Utilizo técnicas de SEO personalizadas para aumentar a visibilidade do seu site e atrair mais tráfego qualificado.",
      },
      ecommerce: {
        title: "Lojas Online Impactantes",
        desc: "Desenvolvo e-commerces personalizados, focados em converter visitantes em clientes efetivos.",
      },
    },

    testimonials: {
      eyebrow: "O que dizem sobre meu trabalho",
      title: "Depoimentos",
      headline: "Transformando ideias em soluções digitais",
      description:
        "Descubra como transformei desafios em sucesso para meus clientes. Com um compromisso inabalável com a qualidade e inovação, cada site que desenvolvo é uma porta aberta para novas oportunidades. Os depoimentos são um testemunho do impacto positivo que meu trabalho trouxe para cada um deles, ultrapassando expectativas e estabelecendo novos padrões em experiência digital.",
      cta: "Solicite um Orçamento Grátis",
      julyanne: {
        role: "Proprietária de E-commerce",
        text: "Nossas vendas aumentaram 40% após o novo checkout desenvolvido pelo Vitor. Performance impecável!",
      },
      leandro: {
        role: "Médico Cardiologista",
        text: "O site passou a autoridade que eu precisava. O sistema de agendamento online facilitou muito a vida dos pacientes.",
      },
      mariana: {
        role: "Corretora de Imóveis",
        text: "Interface intuitiva e visual moderno. Meus clientes elogiam a facilidade de encontrar os imóveis no site.",
      },
      felipe: {
        role: "Fundador de Startup",
        text: "Código limpo e escalável. O Vitor entendeu perfeitamente a complexidade técnica do nosso MVP.",
      },
      patricia: {
        role: "Educadora Online",
        text: "Minha plataforma de cursos ficou incrível. A experiência do aluno melhorou 100% com a nova interface.",
      },
      antonio: {
        role: "Ator e Artista",
        text: "O Vitor conseguiu traduzir minha essência artística para o digital. O site ficou moderno, rápido e com uma navegação incrível. Trabalho de primeira!",
      },
      leonardo: {
        role: "Advogado Especialista",
        text: "O Vitor revolucionou nosso escritório. As landing pages multiplicaram nossa captação, e o portal de gestão jurídica automatizou toda a rotina com o Kanban e acesso do cliente aos documentos. Uma entrega excepcional!",
      },
    },

    projects: {
      eyebrow: "Veja soluções reais",
      title: "Alguns projetos",
      empty: "Nenhum projeto nessa categoria ainda.",
      filters: {
        all: "Todos",
        institucional: "Institucional",
        landing: "Landing Page",
        ecommerce: "E-Commerce",
        saas: "SaaS",
        onepage: "One Page",
        app: "App",
      },
      cta: {
        site: "Acesse o site",
        system: "Acesse o sistema",
        design: "Ver design",
      },
      badges: {
        institucional: "Institucional",
        blogInstitucional: "Blog • Institucional",
        landing: "Landing Page",
        onepageApi: "One Page • API",
        ecommerce: "E-Commerce",
        saas: "SaaS",
        saasAi: "SaaS • IA",
        saasCrm: "SaaS • CRM",
        appPwa: "App • PWA",
        appMultiplayer: "App • Multiplayer",
      },
      items: {
        bandeirantes: {
          desc: "Agendamento de exames e acesso a resultados integrado a sistemas internos, com serviço rápido e intuitivo.",
        },
        clubeBem: {
          desc: "Contratação de planos e gestão de mensalidades para clube de saúde, com experiência digital clara e segura.",
        },
        enigma: {
          desc: "Presença digital estratégica com foco em conversão, velocidade, responsividade e impacto visual.",
        },
        vaiChover: {
          desc: "Consulta de clima em tempo real com previsão horária e semanal, temperatura, umidade e geolocalização.",
        },
        bree: {
          desc: "Plataforma para revendedoras de maquiagem, facilitando compra de kits e início autônomo da revenda.",
        },
        naturalle: {
          desc: "Site que direciona o cliente ao WhatsApp com atendimento rápido e personalizado por categoria de produto.",
        },
        trimup: {
          desc: "Aplicação web para barbearia com agendamento de serviços de qualquer lugar, fácil e confortável.",
        },
        turios: {
          desc: "Micro-SaaS para automatizar e profissionalizar o atendimento via WhatsApp com inteligência artificial.",
        },
        juridico: {
          title: "Portal de Gestão Jurídica",
          desc: "Plataforma completa com controle de processos via Kanban, integração e gestão de documentos, automação de tarefas por e-mail e portal exclusivo para o cliente acompanhar os status.",
        },
        planoSaude: {
          title: "Revisão de Plano de Saúde",
          desc: "Página estratégica de alta conversão desenvolvida para captar clientes prejudicados por reajustes abusivos em planos de saúde.",
        },
        voo: {
          title: "Indenização Aérea Express",
          desc: "Landing page ágil e direta focada na dor do usuário. Facilita o contato imediato de passageiros que sofreram com atrasos ou cancelamentos de voos.",
        },
        andrade: {
          desc: "Site institucional completo com design que transmite autoridade e segurança. Apresenta o corpo jurídico e todas as áreas de atuação do escritório.",
        },
        meetzap: {
          desc: "PWA multiplataforma (Web, Play Store e App Store) para encontros por vídeo. Conta com radar de festas locais e matchmaking em tempo real para aproximar pessoas.",
        },
        impostor: {
          title: "Descubra o Impostor",
          desc: "Jogo multiplayer online de dedução: cada jogador recebe uma pergunta, mas o impostor recebe uma diferente e precisa se disfarçar. De 3 a 8 jogadores, sala com código único e votação secreta em tempo real.",
        },
      },
    },

    certs: {
      eyebrow: "Aprendizado contínuo",
      title: "Certificados",
      description:
        "Coleção de certificados e credenciais focada em Cloud, React, Node e Dados.",
      filters: {
        all: "Todos",
        cloud: "Cloud",
        dev: "Dev",
        data: "Dados",
      },
      view: "Ver credencial",
      stats: {
        total: "Total",
        cloud: "Cloud",
        dev: "Dev",
        data: "Dados",
      },
      dates: {
        jun2024: "Jun 2024",
        jul2024: "Jul 2024",
        ago2024: "Ago 2024",
        set2024: "Set 2024",
        jan2025: "Jan 2025",
        jun2025: "Jun 2025",
      },
      tags: {
        fullstack: "Full Stack",
        dev: "Dev",
        angular: "Angular",
        frontend: "Front-End",
        backend: "Back-End",
        python: "Python",
        data: "Dados",
        azure: "Azure",
        cloud: "Cloud",
        ai: "IA",
        fundamentals: "Fundamentos",
        uiux: "UI/UX",
        design: "Design",
        web: "Web",
      },
      items: {
        xp: "XP Inc. - Full Stack Developer",
        angular: "Potência Tech Angular Developer",
        dataScience: "Potência Tech | Ciência de Dados",
        santander: "Santander 2025 - Front-End",
        az204: "Bootcamp Microsoft Certification Challenge #2 AZ-204",
        aiFundamentals: "Formação Fundamentos de Inteligência Artificial",
        pythonBackend: "Formação Python Backend Developer",
        uiux: "Formação UI/UX Designer",
        pythonData: "Python para Cientista de Dados",
      },
    },

    contact: {
      eyebrow: "Vamos conversar",
      title: "Entre em Contato",
      headline: "Pronto para transformar suas ideias em realidade?",
      description:
        "Estou aqui para ajudar você a criar soluções digitais que impulsionam o crescimento do seu negócio. Entre em contato para discutirmos suas necessidades e como podemos alcançar seus objetivos juntos.",
      listTitle: "Contate-me",
      emailLabel: "Email:",
      locationLabel: "Localização:",
      location: "Rio de Janeiro/RJ - Brasil",
      socialTitle: "Redes Sociais:",
      formTitle: "Envie sua mensagem",
      form: {
        name: "Nome*",
        whatsapp: "WhatsApp*",
        email: "E-mail*",
        company: "Empresa (Opcional)",
        message: "Mensagem*",
        placeholder: "Descreva um pouco do seu projeto...",
        submit: "Enviar Mensagem",
        success: "Sua mensagem foi enviada com sucesso!",
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* ENGLISH                                                            */
  /* ------------------------------------------------------------------ */
  en: {
    lang: {
      label: "Language",
      pt: "Português",
      en: "English",
    },

    nav: {
      home: "HOME",
      about: "ABOUT",
      services: "SERVICES",
      projects: "PROJECTS",
      certificates: "CERTIFICATES",
      contact: "CONTACT",
    },

    footer: {
      rights: "All rights reserved",
      developed: "Developed by",
    },

    meta: {
      home: {
        title: "Vitor Norton │ Fullstack Developer",
        description:
          "Norton Developer: custom digital solutions to elevate your online presence. Website development, SEO optimization, e-commerce and more. Turn your digital ideas into reality with Norton Developer.",
      },
      about: {
        title: "Vitor Norton │ Fullstack Developer",
        description:
          "Portfolio of Vitor Norton, Full Stack Developer in training. Projects built with React, JavaScript, TypeScript, Node.js, Python, PHP, MySQL, Supabase, UI/UX, data analysis and apps published on the Play Store.",
      },
      services: {
        title: "Vitor Norton │ Services",
        description:
          "Norton Developer: custom digital solutions to elevate your online presence. Website development, SEO optimization, e-commerce and more.",
      },
      projects: {
        title: "Vitor Norton │ Projects",
        description:
          "Projects built by Vitor Norton - Fullstack Developer. Real digital solutions for real clients.",
      },
      certificates: {
        title: "Vitor Norton │ Certificates",
        description:
          "Certificates and credentials of Vitor Norton - Fullstack Developer. See my learning track focused on Cloud, React, Node and more.",
      },
      contact: {
        title: "Vitor Norton │ Contact",
        description:
          "Get in touch with Vitor Norton, Fullstack Developer. Let's turn your digital ideas into reality.",
      },
    },

    home: {
      role: "Developer",
      typedWords: ["Freelancer", "Creative", "Web", "Entrepreneur", "SEO"],
    },

    about: {
      eyebrow: "Get to know me",
      title: "ABOUT ME",
      greeting: "Hi, my name is Vitor Norton",
      p1: "I'm a Full Stack Developer in training and a Computer Science student, with hands-on experience building web and mobile applications and results-driven digital solutions. My background combines software development, digital marketing, data, automation and product thinking.",
      p2: "I've built projects with React, JavaScript, TypeScript, Node.js, Python, PHP, MySQL, Supabase, Tailwind CSS and Figma — including applications with authentication, API integrations, a separate back-end, responsive interfaces and real releases, such as apps available on the Play Store.",
      p3: "My goal is to build scalable, intuitive and genuinely useful solutions, combining code, user experience and data analysis to solve real problems. I keep growing as a Full Stack Developer, focused on modern applications, digital product and technology applied strategically.",
      btnAgency: "My Agency",
      btnCv: "Download CV",
    },

    skills: {
      eyebrow: "Take a look at my",
      title: "Skills",
      description:
        "I have hands-on experience with web and full stack development, using technologies such as HTML5, CSS3, JavaScript, TypeScript, React, Angular, Node.js, Express, PHP, Python, Java, MySQL, Supabase, Tailwind CSS, Bootstrap, Git, GitHub and Figma. I'm also deepening my knowledge in Data Science, Power BI, AI, UX/UI and architecture best practices, aiming to build functional, responsive, well-structured applications driven by user experience.",
      softTitle: "Soft skills",
      soft: {
        communication: "Communication",
        collaboration: "Collaboration",
        problemSolving: "Problem solving",
        adaptability: "Adaptability",
        organization: "Organization",
        criticalThinking: "Critical thinking",
        creativity: "Creativity",
        selfLearning: "Self-learning",
        productVision: "Product vision",
        continuousLearning: "Continuous learning",
      },
    },

    services: {
      eyebrow: "How I can help you",
      title: "Explore my services",
      custom: {
        title: "Tailor-Made Websites",
        desc: "I build unique web solutions, fully adapted to your needs and business goals.",
      },
      speed: {
        title: "Speed Up Your Site",
        desc: "Improve your site's performance and speed to deliver a superior experience to your users.",
      },
      deep: {
        title: "Deep Customization",
        desc: "Advanced technical adjustments that align your website with the specific demands of your business.",
      },
      support: {
        title: "Reliable Support",
        desc: "I provide ongoing technical support to make sure your site stays online and efficient.",
      },
      seo: {
        title: "SEO Strategies",
        desc: "I use tailored SEO techniques to increase your site's visibility and attract more qualified traffic.",
      },
      ecommerce: {
        title: "High-Impact Online Stores",
        desc: "I develop custom e-commerce stores focused on turning visitors into actual customers.",
      },
    },

    testimonials: {
      eyebrow: "What people say about my work",
      title: "Testimonials",
      headline: "Turning ideas into digital solutions",
      description:
        "See how I've turned challenges into success for my clients. With an unwavering commitment to quality and innovation, every website I build is an open door to new opportunities. These testimonials are proof of the positive impact my work brought to each of them, exceeding expectations and setting new standards in digital experience.",
      cta: "Request a Free Quote",
      julyanne: {
        role: "E-commerce Owner",
        text: "Our sales grew 40% after the new checkout Vitor built. Flawless performance!",
      },
      leandro: {
        role: "Cardiologist",
        text: "The website gave me the authority I needed. The online booking system made life much easier for my patients.",
      },
      mariana: {
        role: "Real Estate Broker",
        text: "Intuitive interface and modern look. My clients always mention how easy it is to find properties on the site.",
      },
      felipe: {
        role: "Startup Founder",
        text: "Clean, scalable code. Vitor understood the technical complexity of our MVP perfectly.",
      },
      patricia: {
        role: "Online Educator",
        text: "My course platform turned out amazing. The student experience improved 100% with the new interface.",
      },
      antonio: {
        role: "Actor and Artist",
        text: "Vitor managed to translate my artistic essence into the digital world. The site came out modern, fast and with incredible navigation. First-class work!",
      },
      leonardo: {
        role: "Specialist Lawyer",
        text: "Vitor transformed our firm. The landing pages multiplied our lead generation, and the legal management portal automated the entire routine with Kanban and client access to documents. An exceptional delivery!",
      },
    },

    projects: {
      eyebrow: "See real solutions",
      title: "Selected projects",
      empty: "No projects in this category yet.",
      filters: {
        all: "All",
        institucional: "Corporate",
        landing: "Landing Page",
        ecommerce: "E-Commerce",
        saas: "SaaS",
        onepage: "One Page",
        app: "App",
      },
      cta: {
        site: "Visit website",
        system: "Open the system",
        design: "View design",
      },
      badges: {
        institucional: "Corporate",
        blogInstitucional: "Blog • Corporate",
        landing: "Landing Page",
        onepageApi: "One Page • API",
        ecommerce: "E-Commerce",
        saas: "SaaS",
        saasAi: "SaaS • AI",
        saasCrm: "SaaS • CRM",
        appPwa: "App • PWA",
        appMultiplayer: "App • Multiplayer",
      },
      items: {
        bandeirantes: {
          desc: "Exam scheduling and results access integrated with internal systems, delivering a fast and intuitive service.",
        },
        clubeBem: {
          desc: "Plan sign-up and subscription management for a health club, with a clear and secure digital experience.",
        },
        enigma: {
          desc: "Strategic digital presence focused on conversion, speed, responsiveness and visual impact.",
        },
        vaiChover: {
          desc: "Real-time weather lookup with hourly and weekly forecasts, temperature, humidity and geolocation.",
        },
        bree: {
          desc: "Platform for makeup resellers, making it easy to buy kits and start reselling independently.",
        },
        naturalle: {
          desc: "Website that routes customers to WhatsApp for fast, personalized service by product category.",
        },
        trimup: {
          desc: "Web application for barbershops with service booking from anywhere — easy and convenient.",
        },
        turios: {
          desc: "Micro-SaaS that automates and professionalizes WhatsApp customer service using artificial intelligence.",
        },
        juridico: {
          title: "Legal Management Portal",
          desc: "Complete platform with Kanban-based case tracking, document integration and management, e-mail task automation and a dedicated client portal for status follow-up.",
        },
        planoSaude: {
          title: "Health Plan Review",
          desc: "High-conversion strategic page built to reach clients affected by abusive health insurance price increases.",
        },
        voo: {
          title: "Express Flight Compensation",
          desc: "Fast, straight-to-the-point landing page centered on the user's pain. It enables immediate contact for passengers hit by flight delays or cancellations.",
        },
        andrade: {
          desc: "Full corporate website with a design that conveys authority and trust. It presents the legal team and every practice area of the firm.",
        },
        meetzap: {
          desc: "Cross-platform PWA (Web, Play Store and App Store) for video meetups. It features a local party radar and real-time matchmaking to bring people together.",
        },
        impostor: {
          title: "Find the Impostor",
          desc: "Online multiplayer deduction game: every player gets a question, but the impostor gets a different one and has to blend in. From 3 to 8 players, rooms with a unique code and real-time secret voting.",
        },
      },
    },

    certs: {
      eyebrow: "Continuous learning",
      title: "Certificates",
      description:
        "A collection of certificates and credentials focused on Cloud, React, Node and Data.",
      filters: {
        all: "All",
        cloud: "Cloud",
        dev: "Dev",
        data: "Data",
      },
      view: "View credential",
      stats: {
        total: "Total",
        cloud: "Cloud",
        dev: "Dev",
        data: "Data",
      },
      dates: {
        jun2024: "Jun 2024",
        jul2024: "Jul 2024",
        ago2024: "Aug 2024",
        set2024: "Sep 2024",
        jan2025: "Jan 2025",
        jun2025: "Jun 2025",
      },
      tags: {
        fullstack: "Full Stack",
        dev: "Dev",
        angular: "Angular",
        frontend: "Front-End",
        backend: "Back-End",
        python: "Python",
        data: "Data",
        azure: "Azure",
        cloud: "Cloud",
        ai: "AI",
        fundamentals: "Fundamentals",
        uiux: "UI/UX",
        design: "Design",
        web: "Web",
      },
      items: {
        xp: "XP Inc. - Full Stack Developer",
        angular: "Potência Tech Angular Developer",
        dataScience: "Potência Tech | Data Science",
        santander: "Santander 2025 - Front-End",
        az204: "Bootcamp Microsoft Certification Challenge #2 AZ-204",
        aiFundamentals: "Artificial Intelligence Fundamentals Program",
        pythonBackend: "Python Backend Developer Program",
        uiux: "UI/UX Designer Program",
        pythonData: "Python for Data Scientists",
      },
    },

    contact: {
      eyebrow: "Let's talk",
      title: "Get in Touch",
      headline: "Ready to turn your ideas into reality?",
      description:
        "I'm here to help you build digital solutions that drive your business growth. Get in touch so we can discuss your needs and how to reach your goals together.",
      listTitle: "Contact me",
      emailLabel: "Email:",
      locationLabel: "Location:",
      location: "Rio de Janeiro, Brazil",
      socialTitle: "Social Media:",
      formTitle: "Send your message",
      form: {
        name: "Name*",
        whatsapp: "WhatsApp*",
        email: "E-mail*",
        company: "Company (Optional)",
        message: "Message*",
        placeholder: "Tell me a bit about your project...",
        submit: "Send Message",
        success: "Your message was sent successfully!",
      },
    },
  },
};
